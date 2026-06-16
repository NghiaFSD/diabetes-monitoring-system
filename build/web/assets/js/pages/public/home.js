// Navbar scroll effect
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // ==========================================
        // LANGUAGE TRANSLATION SYSTEM
        // ==========================================

        const translations = {
            en: {
                // Navbar
                home: 'Home',
                login: 'Login',
                register: 'Register',
                startAiChat: 'Start AI Chat',

                // Hero
                healthcareSystem: 'Healthcare Intelligence System',
                heroTitle: 'Diabetes Monitoring & Early Warning System',
                heroDescription: 'Monitor medical records, support early diabetes detection, and empower patients with AI-assisted care while doctors make final decisions.',
                getStarted: 'Get Started Now',
                watchDemo: 'Watch Demo',

                // Features Section
                ourFeatures: 'Our Features',
                completeSolution: 'Complete Healthcare Solution',
                featuresSubtitle: 'From patient onboarding to AI-assisted risk scoring, our system is built for safety, clarity, and clinical support.',

                // Feature Cards
                patientRegistration: 'Patient Registration',
                patientRegistrationDesc: 'Secure and simple registration process for patients to create their health profiles.',
                aiChatAssistant: 'AI Chat Assistant',
                aiChatAssistantDesc: 'Intelligent chatbot helps patients track symptoms and provides health guidance.',
                medicalRecords: 'Medical Records',
                medicalRecordsDesc: 'Comprehensive digital records with easy access to health history and reports.',
                riskAssessment: 'Risk Assessment',
                riskAssessmentDesc: 'AI-powered early warning system for diabetes risk detection and monitoring.',
                doctorDashboard: 'Doctor Dashboard',
                doctorDashboardDesc: 'Professional interface for healthcare providers to manage patient care.',
                realTimeMonitoring: 'Real-time Monitoring',
                realTimeMonitoringDesc: 'Continuous health tracking with instant alerts and notifications.',

                // AI Section
                aiAssessment: 'AI Risk Assessment',
                aiAssessmentDesc: 'Our AI assistant gathers health signals like glucose, BMI, blood pressure, and family history to flag early signs of diabetes risk.',
                aiFeature1: 'Structured health capture from conversation',
                aiFeature2: 'Model-based risk suggestions, not diagnosis',
                aiFeature3: 'Doctor-facing recommendations and alerts',
                aiFeature4: 'Continuous learning from patient data',

                // Footer
                footerDesc: 'An advanced clinical dashboard design for diabetes care with AI-assisted patient interaction and real-time medical record tracking.',
                product: 'Product',
                company: 'Company',
                support: 'Support',
                features: 'Features',
                pricing: 'Pricing',
                documentation: 'Documentation',
                api: 'API',
                aboutUs: 'About Us',
                careers: 'Careers',
                blog: 'Blog',
                contact: 'Contact',
                helpCenter: 'Help Center',
                privacyPolicy: 'Privacy Policy',
                termsOfService: 'Terms of Service',
                copyright: '© 2026 Diabetes Monitoring & Early Warning System. All rights reserved.'
            },
            vi: {
                // Navbar
                home: 'Trang chủ',
                login: 'Đăng nhập',
                register: 'Đăng ký',
                startAiChat: 'Bắt đầu Chat AI',

                // Hero
                healthcareSystem: 'Hệ thống Y tế Thông minh',
                heroTitle: 'Giám sát Tiểu đường & Cảnh báo Sớm',
                heroDescription: 'Theo dõi hồ sơ y tế, hỗ trợ phát hiện tiểu đường sớm, và hỗ trợ bệnh nhân với chăm sóc AI trong khi bác sĩ đưa ra quyết định cuối cùng.',
                getStarted: 'Bắt đầu ngay',
                watchDemo: 'Xem Demo',

                // Features Section
                ourFeatures: 'Tính năng của chúng tôi',
                completeSolution: 'Giải pháp Chăm sóc Sức khỏe Toàn diện',
                featuresSubtitle: 'Từ đăng ký bệnh nhân đến đánh giá rủi ro hỗ trợ AI, hệ thống của chúng tôi được xây dựng cho sự an toàn, rõ ràng và hỗ trợ lâm sàng.',

                // Feature Cards
                patientRegistration: 'Đăng ký Bệnh nhân',
                patientRegistrationDesc: 'Quy trình đăng ký an toàn và đơn giản để bệnh nhân tạo hồ sơ sức khỏe.',
                aiChatAssistant: 'Trợ lý Chat AI',
                aiChatAssistantDesc: 'Chatbot thông minh giúp bệnh nhân theo dõi triệu chứng và cung cấp hướng dẫn sức khỏe.',
                medicalRecords: 'Hồ sơ Y tế',
                medicalRecordsDesc: 'Hồ sơ số toàn diện với truy cập dễ dàng vào lịch sử sức khỏe và báo cáo.',
                riskAssessment: 'Đánh giá Rủi ro',
                riskAssessmentDesc: 'Hệ thống cảnh báo sớm dựa trên AI để phát hiện và theo dõi nguy cơ tiểu đường.',
                doctorDashboard: 'Bảng điều khiển Bác sĩ',
                doctorDashboardDesc: 'Giao diện chuyên nghiệp cho nhà cung cấp dịch vụ y tế để quản lý chăm sóc bệnh nhân.',
                realTimeMonitoring: 'Giám sát Thời gian thực',
                realTimeMonitoringDesc: 'Theo dõi sức khỏe liên tục với cảnh báo và thông báo tức thì.',

                // AI Section
                aiAssessment: 'Đánh giá Rủi ro AI',
                aiAssessmentDesc: 'Trợ lý AI của chúng tôi thu thập các tín hiệu sức khỏe như đường huyết, BMI, huyết áp và tiền sử gia đình để phát hiện dấu hiệu tiểu đường sớm.',
                aiFeature1: 'Thu thập sức khỏe có cấu trúc từ cuộc trò chuyện',
                aiFeature2: 'Gợi ý rủi ro dựa trên mô hình, không phải chẩn đoán',
                aiFeature3: 'Khuyến nghị và cảnh báo hướng đến bác sĩ',
                aiFeature4: 'Học liên tục từ dữ liệu bệnh nhân',

                // Footer
                footerDesc: 'Thiết kế bảng điều khiển lâm sàng nâng cao cho chăm sóc tiểu đường với tương tác bệnh nhân hỗ trợ AI và theo dõi hồ sơ y tế thời gian thực.',
                product: 'Sản phẩm',
                company: 'Công ty',
                support: 'Hỗ trợ',
                features: 'Tính năng',
                pricing: 'Giá cả',
                documentation: 'Tài liệu',
                api: 'API',
                aboutUs: 'Về chúng tôi',
                careers: 'Tuyển dụng',
                blog: 'Blog',
                contact: 'Liên hệ',
                helpCenter: 'Trung tâm Trợ giúp',
                privacyPolicy: 'Chính sách Bảo mật',
                termsOfService: 'Điều khoản Dịch vụ',
                copyright: '© 2026 Hệ thống Giám sát Tiểu đường & Cảnh báo Sớm. Đã đăng ký bản quyền.'
            }
        };

        let currentLanguage = localStorage.getItem('diabetesAppLang') || 'en';

        // Toggle language dropdown
        function toggleLangDropdown() {
            const dropdown = document.getElementById('langDropdown');
            dropdown.classList.toggle('active');
        }

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            const dropdown = document.getElementById('langDropdown');
            const switcher = e.target.closest('.lang-switcher');
            if (!switcher && dropdown) {
                dropdown.classList.remove('active');
            }
        });

        // Switch language
        function switchLanguage(lang) {
            currentLanguage = lang;
            localStorage.setItem('diabetesAppLang', lang);

            // Update active state in dropdown
            document.querySelectorAll('.lang-option').forEach(opt => {
                opt.classList.remove('active');
            });
            event.target.closest('.lang-option').classList.add('active');

            // Update current language display
            const langNames = { en: 'English', vi: 'Tiếng Việt' };
            document.getElementById('currentLang').textContent = langNames[lang];

            // Apply translations
            applyTranslations();

            // Close dropdown
            document.getElementById('langDropdown').classList.remove('active');
        }

        // Apply translations
        function applyTranslations() {
            const t = translations[currentLanguage];

            // Update all elements with data-i18n attribute
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (t[key]) {
                    // Handle different element types
                    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                        el.placeholder = t[key];
                    } else {
                        // For elements with icons, preserve the icon
                        const icon = el.querySelector('i');
                        const span = el.querySelector('span');
                        
                        if (key === 'heroTitle' && span) {
                            // Special handling for hero title with styled span
                            span.textContent = 'Giám sát';
                            const textNodes = Array.from(el.childNodes).filter(n => n.nodeType === Node.TEXT_NODE);
                            textNodes.forEach(node => {
                                if (node.textContent.includes('Diabetes')) {
                                    node.textContent = 'Tiểu đường ';
                                } else if (node.textContent.includes('& Early Warning System')) {
                                    node.textContent = ' & Cảnh báo Sớm';
                                }
                            });
                        } else if (icon && !span) {
                            // Element with icon only
                            el.innerHTML = '';
                            el.appendChild(icon);
                            el.appendChild(document.createTextNode(' ' + t[key]));
                        } else {
                            // Simple element
                            el.textContent = t[key];
                        }
                    }
                }
            });
        }

        // Initialize language on page load
        document.addEventListener('DOMContentLoaded', function() {
            const savedLang = localStorage.getItem('diabetesAppLang');
            if (savedLang === 'vi') {
                document.getElementById('currentLang').textContent = 'Tiếng Việt';
                document.querySelectorAll('.lang-option').forEach(opt => {
                    opt.classList.remove('active');
                    if (opt.textContent.includes('Tiếng Việt')) {
                        opt.classList.add('active');
                    }
                });
                applyTranslations();
            }
        });
