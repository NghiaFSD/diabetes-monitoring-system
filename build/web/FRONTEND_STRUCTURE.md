# Frontend structure

The frontend is organized by responsibility and role.

```text
web/
├── assets/
│   ├── css/
│   │   ├── base/
│   │   ├── components/
│   │   ├── layouts/
│   │   └── pages/{public,patient,doctor,admin}/
│   └── js/
│       ├── core/
│       ├── components/
│       └── pages/{public,patient,doctor,admin}/
└── WEB-INF/views/{components,patient,doctor,admin,errors}/
```

## Rules

- JSP files contain markup and server-rendered values only.
- Page-specific CSS and JavaScript live under `assets/*/pages/<role>`.
- Reusable UI behavior lives under `assets/js/components`.
- HTTP requests use `ApiClient`; do not hard-code the deployed context path.
- Shared role components use JSP fragments under `WEB-INF/views/components`.
- All protected role pages must be placed under `WEB-INF/views` and reached through a servlet controller.
- Public URLs use role routes such as `/patient/dashboard`, `/doctor/dashboard`, and `/admin/dashboard`; never link directly to role JSP files.

## Patient routes

- `/patient/dashboard`: summary and shortcuts only.
- `/patient/health-records/new`: submit a health record.
- `/patient/health-records`: browse submitted records.
- `/patient/health-records/detail?id={id}`: view metrics, diagnosis, and related AI chat.
- `/patient/ai-chat`: start a new AI conversation.
- `/patient/profile`: update personal information.
- Dynamic text must use `textContent`; sanitize any content that must be rendered as HTML.
