package com.diabetes.monitoring.servlet;

import com.diabetes.monitoring.model.User;
import com.diabetes.monitoring.util.DatabaseConnection;
import com.diabetes.monitoring.util.GeminiIntegration;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;
import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public class AIChatServlet extends HttpServlet {
    private final GeminiIntegration geminiIntegration = new GeminiIntegration();

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        String message = request.getParameter("message");
        User currentUser = (User) request.getSession().getAttribute("currentUser");
        if (message == null || message.trim().isEmpty()) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");
            response.getWriter().print("{\"error\":\"Message is required\"}");
            return;
        }

        String userName = currentUser.getFullName();
        Integer patientId = findPatientId(currentUser);
        if (patientId == null) {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");
            response.getWriter().print("{\"error\":\"Patient not found\"}");
            return;
        }

        String currentHealthContext = getCurrentHealthContext(patientId);
        String conversationHistory = getConversationHistory(patientId);
        String promptWithContext = "User Name: " + userName
                + "\nPatient ID: " + patientId
                + "\nSaved health data:\n" + currentHealthContext
                + "\nPrevious conversation:\n" + conversationHistory
                + "\nCurrent message: " + message
                + "\nInstruction: Continue the conversation using previous information. If lab test indicators are missing, ask for diabetes-related symptoms and return symptoms in healthData.symptoms.";
        String aiReply = geminiIntegration.getChatResponse(promptWithContext);

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        try (PrintWriter out = response.getWriter()) {
            String cleanReply = aiReply.trim();
            String jsonReply;

            if (cleanReply.startsWith("{") && cleanReply.endsWith("}")) {
                jsonReply = cleanReply;
            } else {
                String escapedMsg = cleanReply.replace("\\", "\\\\")
                                             .replace("\"", "\\\"")
                                             .replace("\n", "\\n")
                                             .replace("\r", "");
                jsonReply = "{\"reply\": \"" + escapedMsg + "\", \"healthData\": {\"hba1c\":0, \"bmi\":0, \"tg\":0, \"hdl\":0, \"symptoms\":\"\"}}";
            }
            saveAiState(patientId, message, jsonReply);
            jsonReply = mergeHealthSummary(patientId, jsonReply);
            out.print(jsonReply);
        }
    }

    private Integer findPatientId(User user) {
        if (user == null || user.getEmail() == null) return null;
        String sql = "SELECT patient_id FROM Patient WHERE email = ?";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setString(1, user.getEmail());
            try (ResultSet resultSet = statement.executeQuery()) {
                if (resultSet.next()) {
                    return resultSet.getInt("patient_id");
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }

    private String getCurrentHealthContext(int patientId) {
        StringBuilder context = new StringBuilder();
        String patientSql = "SELECT full_name, date_of_birth, gender FROM Patient WHERE patient_id = ?";
        String healthRecordSql = "SELECT TOP 1 urea, cr, hba1c, chol, tg, hdl, ldl, vldl, bmi, " +
                "weight, height, other_information, created_at FROM Healthy_Record " +
                "WHERE patient_id = ? ORDER BY created_at DESC, health_record_id DESC";
        try (Connection connection = DatabaseConnection.getConnection()) {
            try (PreparedStatement statement = connection.prepareStatement(patientSql)) {
                statement.setInt(1, patientId);
                try (ResultSet resultSet = statement.executeQuery()) {
                    if (resultSet.next()) {
                        context.append("Patient: ").append(nullToEmpty(resultSet.getString("full_name")))
                               .append(", DOB: ").append(nullToEmpty(resultSet.getString("date_of_birth")))
                               .append(", Gender: ").append(nullToEmpty(resultSet.getString("gender"))).append("\n");
                    }
                }
            }
            try (PreparedStatement statement = connection.prepareStatement(healthRecordSql)) {
                statement.setInt(1, patientId);
                try (ResultSet resultSet = statement.executeQuery()) {
                    if (resultSet.next()) {
                        context.append("Latest health record: created_at=").append(nullToEmpty(resultSet.getString("created_at")))
                               .append(", urea=").append(nullToEmpty(resultSet.getString("urea")))
                               .append(", cr=").append(nullToEmpty(resultSet.getString("cr")))
                               .append(", hba1c=").append(nullToEmpty(resultSet.getString("hba1c")))
                               .append(", chol=").append(nullToEmpty(resultSet.getString("chol")))
                               .append(", tg=").append(nullToEmpty(resultSet.getString("tg")))
                               .append(", hdl=").append(nullToEmpty(resultSet.getString("hdl")))
                               .append(", ldl=").append(nullToEmpty(resultSet.getString("ldl")))
                               .append(", vldl=").append(nullToEmpty(resultSet.getString("vldl")))
                               .append(", bmi=").append(nullToEmpty(resultSet.getString("bmi")))
                               .append(", weight=").append(nullToEmpty(resultSet.getString("weight")))
                               .append(", height=").append(nullToEmpty(resultSet.getString("height")))
                               .append(", symptoms=").append(nullToEmpty(resultSet.getString("other_information"))).append("\n");
                    }
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return context.length() == 0 ? "No saved patient/lab data found." : context.toString();
    }

    private String getConversationHistory(int patientId) {
        String sql = "SELECT TOP 1 chat_history FROM AI_Conversation WHERE patient_id = ? " +
                "ORDER BY created_at DESC, conversation_id DESC";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, patientId);
            try (ResultSet resultSet = statement.executeQuery()) {
                if (resultSet.next()) {
                    String history = resultSet.getString("chat_history");
                    if (history != null && history.length() > 3000) {
                        return history.substring(history.length() - 3000);
                    }
                    return nullToEmpty(history);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return "";
    }

    private void saveAiState(int patientId, String userMessage, String aiJson) {
        String oldHistory = getConversationHistory(patientId);
        String reply = extractJsonString(aiJson, "reply");
        String newHistory = trimHistory(oldHistory + "\nPatient: " + nullToEmpty(userMessage) + "\nAI: " + reply);
        String sql = "INSERT INTO AI_Conversation (patient_id, chat_history, ai_summary, created_at) " +
                "VALUES (?, ?, ?, GETDATE())";
        try (Connection connection = DatabaseConnection.getConnection();
            PreparedStatement statement = connection.prepareStatement(sql)) {
            statement.setInt(1, patientId);
            statement.setString(2, newHistory);
            statement.setString(3, aiJson);
            statement.executeUpdate();
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    private String mergeHealthSummary(int patientId, String aiJson) {
        BigDecimal urea = extractJsonDecimal(aiJson, "urea");
        BigDecimal cr = extractJsonDecimal(aiJson, "cr");
        BigDecimal hba1c = extractJsonDecimal(aiJson, "hba1c");
        BigDecimal chol = extractJsonDecimal(aiJson, "chol");
        BigDecimal bmi = extractJsonDecimal(aiJson, "bmi");
        BigDecimal tg = extractJsonDecimal(aiJson, "tg");
        BigDecimal hdl = extractJsonDecimal(aiJson, "hdl");
        BigDecimal ldl = extractJsonDecimal(aiJson, "ldl");
        BigDecimal vldl = extractJsonDecimal(aiJson, "vldl");
        BigDecimal weight = extractJsonDecimal(aiJson, "weight");
        BigDecimal height = extractJsonDecimal(aiJson, "height");
        String symptoms = extractJsonString(aiJson, "symptoms");
        String healthRecordSql = "SELECT TOP 1 urea, cr, hba1c, chol, tg, hdl, ldl, vldl, bmi, " +
                "weight, height, other_information FROM Healthy_Record WHERE patient_id = ? " +
                "ORDER BY created_at DESC, health_record_id DESC";
        try (Connection connection = DatabaseConnection.getConnection()) {
            try (PreparedStatement statement = connection.prepareStatement(healthRecordSql)) {
                statement.setInt(1, patientId);
                try (ResultSet resultSet = statement.executeQuery()) {
                    if (resultSet.next()) {
                        if (isEmptyNumber(urea)) urea = resultSet.getBigDecimal("urea");
                        if (isEmptyNumber(cr)) cr = resultSet.getBigDecimal("cr");
                        if (isEmptyNumber(hba1c)) hba1c = resultSet.getBigDecimal("hba1c");
                        if (isEmptyNumber(chol)) chol = resultSet.getBigDecimal("chol");
                        if (isEmptyNumber(bmi)) bmi = resultSet.getBigDecimal("bmi");
                        if (isEmptyNumber(tg)) tg = resultSet.getBigDecimal("tg");
                        if (isEmptyNumber(hdl)) hdl = resultSet.getBigDecimal("hdl");
                        if (isEmptyNumber(ldl)) ldl = resultSet.getBigDecimal("ldl");
                        if (isEmptyNumber(vldl)) vldl = resultSet.getBigDecimal("vldl");
                        if (isEmptyNumber(weight)) weight = resultSet.getBigDecimal("weight");
                        if (isEmptyNumber(height)) height = resultSet.getBigDecimal("height");
                        if (symptoms.isEmpty()) symptoms = nullToEmpty(resultSet.getString("other_information"));
                    }
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        String reply = extractJsonString(aiJson, "reply");
        return "{\"reply\":\"" + escapeJson(reply) + "\",\"healthData\":{\"urea\":" + numberToJson(urea)
                + ",\"cr\":" + numberToJson(cr)
                + ",\"hba1c\":" + numberToJson(hba1c)
                + ",\"chol\":" + numberToJson(chol)
                + ",\"bmi\":" + numberToJson(bmi)
                + ",\"tg\":" + numberToJson(tg)
                + ",\"hdl\":" + numberToJson(hdl)
                + ",\"ldl\":" + numberToJson(ldl)
                + ",\"vldl\":" + numberToJson(vldl)
                + ",\"weight\":" + numberToJson(weight)
                + ",\"height\":" + numberToJson(height)
                + ",\"symptoms\":\"" + escapeJson(symptoms) + "\"}}";
    }

    private String extractJsonString(String json, String key) {
        String search = "\"" + key + "\"";
        int keyIndex = json.indexOf(search);
        if (keyIndex == -1) return "";
        int colonIndex = json.indexOf(":", keyIndex);
        int startQuote = json.indexOf("\"", colonIndex + 1);
        if (colonIndex == -1 || startQuote == -1) return "";
        StringBuilder value = new StringBuilder();
        boolean escaped = false;
        for (int i = startQuote + 1; i < json.length(); i++) {
            char c = json.charAt(i);
            if (escaped) {
                value.append(c);
                escaped = false;
            } else if (c == '\\') {
                escaped = true;
            } else if (c == '"') {
                break;
            } else {
                value.append(c);
            }
        }
        return value.toString().trim();
    }

    private BigDecimal extractJsonDecimal(String json, String key) {
        String search = "\"" + key + "\"";
        int keyIndex = json.indexOf(search);
        if (keyIndex == -1) return null;
        int colonIndex = json.indexOf(":", keyIndex);
        if (colonIndex == -1) return null;
        int start = colonIndex + 1;
        while (start < json.length() && Character.isWhitespace(json.charAt(start))) start++;
        int end = start;
        while (end < json.length() && "-0123456789.".indexOf(json.charAt(end)) >= 0) end++;
        try {
            return new BigDecimal(json.substring(start, end));
        } catch (Exception e) {
            return null;
        }
    }

    private String trimHistory(String history) {
        if (history == null) return "";
        return history.length() > 4000 ? history.substring(history.length() - 4000) : history;
    }

    private boolean isEmptyNumber(BigDecimal value) {
        return value == null || value.compareTo(BigDecimal.ZERO) == 0;
    }

    private String numberToJson(BigDecimal value) {
        if (value == null) return "0";
        return value.stripTrailingZeros().toPlainString();
    }

    private String escapeJson(String text) {
        if (text == null) return "";
        return text.replace("\\", "\\\\")
                   .replace("\"", "\\\"")
                   .replace("\b", "\\b")
                   .replace("\f", "\\f")
                   .replace("\n", "\\n")
                   .replace("\r", "\\r")
                   .replace("\t", "\\t");
    }

    private String nullToEmpty(String value) {
        return value == null ? "" : value;
    }
}
