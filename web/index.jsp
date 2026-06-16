<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Diabetes Monitoring & Early Warning System</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="${pageContext.request.contextPath}/assets/css/pages/public/common.css" />
    <link rel="stylesheet" href="${pageContext.request.contextPath}/assets/css/base/variables.css">
    <link rel="stylesheet" href="${pageContext.request.contextPath}/assets/css/pages/public/home.css">
</head>
<body>
    <!-- Navbar -->
    <nav class="modern-navbar" id="navbar">
        <div class="nav-container">
            <a href="index.jsp" class="brand">
                <div class="brand-icon">
                    <i class="bi bi-heart-pulse-fill"></i>
                </div>
                <span>DiabetesCare</span>
            </a>
            <div class="nav-links">
                <a href="index.jsp" class="nav-link" data-i18n="home">Home</a>
                <a href="login.jsp" class="nav-link" data-i18n="login">Login</a>
                <a href="register.jsp" class="nav-link" data-i18n="register">Register</a>
                <div style="position: relative;">
                    <button class="lang-switcher" onclick="toggleLangDropdown()">
                        <i class="bi bi-globe"></i>
                        <span id="currentLang">English</span>
                        <i class="bi bi-chevron-down" style="font-size: 0.75rem;"></i>
                    </button>
                    <div class="lang-dropdown" id="langDropdown">
                        <div class="lang-option active" onclick="switchLanguage('en')">
                            <span class="lang-flag">🇺🇸</span>
                            <span>English</span>
                        </div>
                        <div class="lang-option" onclick="switchLanguage('vi')">
                            <span class="lang-flag">🇻🇳</span>
                            <span>Tiếng Việt</span>
                        </div>
                    </div>
                </div>
                <a href="login.jsp" class="btn-primary-nav" data-i18n="startAiChat">Start AI Chat</a>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero-modern">
        <div class="hero-content">
            <div class="hero-text">
                <div class="hero-badge">
                    <i class="bi bi-shield-check"></i>
                    <span data-i18n="healthcareSystem">Healthcare Intelligence System</span>
                </div>
                <h1 class="hero-title" data-i18n="heroTitle">
                    Diabetes <span>Monitoring</span> & Early Warning System
                </h1>
                <p class="hero-description" data-i18n="heroDescription">
                    Monitor medical records, support early diabetes detection, and empower patients with AI-assisted care while doctors make final decisions.
                </p>
                <div class="hero-buttons">
                    <a href="register.jsp" class="btn-hero-primary">
                        <span data-i18n="getStarted">Get Started Now</span>
                        <i class="bi bi-arrow-right"></i>
                    </a>
                    <a href="login.jsp" class="btn-hero-secondary">
                        <i class="bi bi-play-circle"></i>
                        <span data-i18n="watchDemo">Watch Demo</span>
                    </a>
                </div>
            </div>
            <div class="hero-visual">
                <div class="hero-card-modern">
                    <h5 class="fw-bold mb-3 text-dark">
                        <i class="bi bi-activity text-vinmec me-2"></i>Real-time Health Monitoring
                    </h5>
                    <p class="text-secondary small mb-4">Track your vital signs with precision and get instant insights.</p>
                    <div class="d-flex justify-content-between mb-4">
                        <div>
                            <div class="stat-number">98%</div>
                            <div class="stat-label">Accuracy</div>
                        </div>
                        <div>
                            <div class="stat-number">24/7</div>
                            <div class="stat-label">Monitoring</div>
                        </div>
                        <div>
                            <div class="stat-number">15k+</div>
                            <div class="stat-label">Patients</div>
                        </div>
                    </div>
                    <div class="progress mb-2" style="height: 8px;">
                        <div class="progress-bar" role="progressbar" style="width: 75%; background: linear-gradient(90deg, #2dbbbc, #239495);"></div>
                    </div>
                    <small class="text-muted">Glucose Level: 7.8 mmol/L (Normal)</small>
                </div>
                <div class="floating-card floating-card-1">
                    <div class="d-flex align-items-center gap-3">
                        <div class="bg-success rounded-circle p-2">
                            <i class="bi bi-check-lg text-white"></i>
                        </div>
                        <div>
                            <div class="fw-bold text-dark">Health Check</div>
                            <small class="text-muted">All systems normal</small>
                        </div>
                    </div>
                </div>
                <div class="floating-card floating-card-2">
                    <div class="d-flex align-items-center gap-2 text-warning">
                        <i class="bi bi-bell-fill"></i>
                        <span class="fw-semibold">3 Alerts</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
        <div class="stats-container">
            <div class="stat-card-modern">
                <div class="stat-card-number">15k+</div>
                <div class="stat-card-label">Active Patients</div>
            </div>
            <div class="stat-card-modern">
                <div class="stat-card-number">98%</div>
                <div class="stat-card-label">Patient Satisfaction</div>
            </div>
            <div class="stat-card-modern">
                <div class="stat-card-number">24/7</div>
                <div class="stat-card-label">AI Monitoring</div>
            </div>
            <div class="stat-card-modern">
                <div class="stat-card-number">50+</div>
                <div class="stat-card-label">Expert Doctors</div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
        <div class="section-header">
            <div class="section-tag">
                <i class="bi bi-stars"></i>
                <span data-i18n="ourFeatures">Our Features</span>
            </div>
            <h2 class="section-title" data-i18n="completeSolution">Complete Healthcare Solution</h2>
            <p class="section-subtitle" data-i18n="featuresSubtitle">From patient onboarding to AI-assisted risk scoring, our system is built for safety, clarity, and clinical support.</p>
        </div>
        <div class="features-grid">
            <div class="feature-card-modern">
                <div class="feature-icon">
                    <i class="bi bi-file-medical"></i>
                </div>
                <h3 class="feature-title" data-i18n="patientRegistration">Patient Registration</h3>
                <p class="feature-desc" data-i18n="patientRegistrationDesc">Secure and simple registration process for patients to create their health profiles.</p>
            </div>
            <div class="feature-card-modern">
                <div class="feature-icon">
                    <i class="bi bi-exclamation-triangle"></i>
                </div>
                <h3 class="feature-title" data-i18n="riskAssessment">Risk Assessment</h3>
                <p class="feature-desc" data-i18n="riskAssessmentDesc">AI-powered early warning system for diabetes risk detection and monitoring.</p>
            </div>
            <div class="feature-card-modern">
                <div class="feature-icon">
                    <i class="bi bi-robot"></i>
                </div>
                <h3 class="feature-title" data-i18n="aiChatAssistant">AI Chat Assistant</h3>
                <p class="feature-desc" data-i18n="aiChatAssistantDesc">Intelligent chatbot helps patients track symptoms and provides health guidance.</p>
            </div>
        </div>
    </section>

    <!-- AI Section -->
    <section class="ai-section">
        <div class="ai-container">
            <div class="ai-content">
                <h3 class="ai-title" data-i18n="aiAssessment">
                    <i class="bi bi-cpu me-2"></i>AI Risk Assessment
                </h3>
                <p class="ai-desc" data-i18n="aiAssessmentDesc">
                    Our AI assistant gathers health signals like glucose, BMI, blood pressure, and family history to flag early signs of diabetes risk.
                </p>
                <ul class="ai-list">
                    <li data-i18n="aiFeature1">
                        <i class="bi bi-check"></i>
                        Structured health capture from conversation
                    </li>
                    <li data-i18n="aiFeature2">
                        <i class="bi bi-check"></i>
                        Model-based risk suggestions, not diagnosis
                    </li>
                    <li data-i18n="aiFeature3">
                        <i class="bi bi-check"></i>
                        Doctor-facing recommendations and alerts
                    </li>
                    <li data-i18n="aiFeature4">
                        <i class="bi bi-check"></i>
                        Continuous learning from patient data
                    </li>
                </ul>
            </div>
            <div class="ai-cards">
                <div class="ai-card-item">
                    <div class="ai-card-icon">
                        <i class="bi bi-heart-pulse"></i>
                    </div>
                    <h4 class="ai-card-title">Risk Assessment</h4>
                    <p class="ai-card-desc">Advanced algorithms analyze multiple health factors to provide comprehensive risk profiles.</p>
                </div>
                <div class="ai-card-item">
                    <div class="ai-card-icon">
                        <i class="bi bi-graph-up-arrow"></i>
                    </div>
                    <h4 class="ai-card-title">Trend Analysis</h4>
                    <p class="ai-card-desc">Track health metrics over time with visual charts and predictive insights.</p>
                </div>
                <div class="ai-card-item">
                    <div class="ai-card-icon">
                        <i class="bi bi-bell"></i>
                    </div>
                    <h4 class="ai-card-title">Smart Alerts</h4>
                    <p class="ai-card-desc">Timely notifications for both patients and doctors when attention is needed.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
        <div class="cta-container">
            <h2 class="cta-title">Ready to Take Control of Your Health?</h2>
            <p class="cta-desc">Join thousands of patients who trust our system for their diabetes monitoring and early warning needs.</p>
            <a href="register.jsp" class="btn-cta">
                Create Free Account
                <i class="bi bi-arrow-right ms-2"></i>
            </a>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer-modern">
        <div class="footer-container">
            <div class="footer-grid">
                <div>
                    <div class="footer-brand">
                        <div class="footer-brand-icon">
                            <i class="bi bi-heart-pulse-fill"></i>
                        </div>
                        <span class="footer-brand-text">DiabetesCare</span>
                    </div>
                    <p class="footer-desc" data-i18n="footerDesc">
                        An advanced clinical dashboard design for diabetes care with AI-assisted patient interaction and real-time medical record tracking.
                    </p>
                </div>
                <div>
                    <h4 class="footer-title" data-i18n="product">Product</h4>
                    <ul class="footer-links">
                        <li><a href="#" data-i18n="features">Features</a></li>
                        <li><a href="#" data-i18n="pricing">Pricing</a></li>
                        <li><a href="#" data-i18n="documentation">Documentation</a></li>
                        <li><a href="#" data-i18n="api">API</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="footer-title" data-i18n="company">Company</h4>
                    <ul class="footer-links">
                        <li><a href="#" data-i18n="aboutUs">About Us</a></li>
                        <li><a href="#" data-i18n="careers">Careers</a></li>
                        <li><a href="#" data-i18n="blog">Blog</a></li>
                        <li><a href="#" data-i18n="contact">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="footer-title" data-i18n="support">Support</h4>
                    <ul class="footer-links">
                        <li><a href="#" data-i18n="helpCenter">Help Center</a></li>
                        <li><a href="#" data-i18n="privacyPolicy">Privacy Policy</a></li>
                        <li><a href="#" data-i18n="termsOfService">Terms of Service</a></li>
                        <li><a href="#">support@diabetes-monitoring.edu</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p data-i18n="copyright">© 2026 Diabetes Monitoring & Early Warning System. All rights reserved.</p>
            </div>
        </div>
    </footer>
    <script src="${pageContext.request.contextPath}/assets/js/pages/public/home.js"></script>
</body>
</html>
