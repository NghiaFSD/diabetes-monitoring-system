package com.diabetes.monitoring.servlet;

import com.diabetes.monitoring.model.User;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import java.io.IOException;

public class PatientPageServlet extends HttpServlet {

    private static final String PATIENT_VIEW_ROOT = "/WEB-INF/views/patient/";

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        HttpSession session = request.getSession(false);
        User currentUser = session == null ? null : (User) session.getAttribute("currentUser");

        if (currentUser == null) {
            response.sendRedirect(request.getContextPath() + "/login.jsp");
            return;
        }

        if (!"patient".equals(currentUser.getRole())) {
            response.sendError(HttpServletResponse.SC_FORBIDDEN);
            return;
        }

        String view = resolveView(request.getServletPath());
        if (view == null) {
            response.sendError(HttpServletResponse.SC_NOT_FOUND);
            return;
        }

        request.getRequestDispatcher(PATIENT_VIEW_ROOT + view).forward(request, response);
    }

    private String resolveView(String servletPath) {
        if ("/patient/dashboard".equals(servletPath)) {
            return "dashboard.jsp";
        }
        if ("/patient/ai-chat".equals(servletPath)) {
            return "ai-chat.jsp";
        }
        if ("/patient/health-records/new".equals(servletPath)) {
            return "health-record-form.jsp";
        }
        if ("/patient/health-records".equals(servletPath)) {
            return "health-record-list.jsp";
        }
        if ("/patient/health-records/detail".equals(servletPath)) {
            return "health-record-detail.jsp";
        }
        if ("/patient/profile".equals(servletPath)) {
            return "profile.jsp";
        }
        return null;
    }
}
