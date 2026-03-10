## Package manager
```
Add-Migration Initial -Context AndrewEhloOrg.TestE.Data.Repositories.TestEDbContext -Project AndrewEhloOrg.TestE.Data.PostgreSql -StartupProject AndrewEhloOrg.TestE.Data.PostgreSql -OutputDir Migrations -Verbose -Debug
```

### Entity Framework Core Commands
```
dotnet tool install --global dotnet-ef --version 8.*
```

**Generate Migrations**
```
dotnet ef migrations add Initial -- "{connection string}"
dotnet ef migrations add Update1 -- "{connection string}"
dotnet ef migrations add Update2 -- "{connection string}"
```
etc..

**Apply Migrations**
```
dotnet ef database update -- "{connection string}"
```
