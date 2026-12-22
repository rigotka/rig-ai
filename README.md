### Local development configuration

Initialize User Secrets in `RigAI.Api`:

```bash
dotnet user-secrets init
```

Add required secrets:

```bash
dotnet user-secrets set "AdminBootstrap:Password" "PASSWORD"
dotnet user-secrets set "Jwt:Secret" "JWT_SECRET"
dotnet user-secrets set "S3:AccessKey" "ACCESS_KEY"
dotnet user-secrets set "S3:SecretKey" "SECRET_KEY"
```
