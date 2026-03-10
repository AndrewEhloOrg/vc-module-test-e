using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using AndrewEhloOrg.TestE.Data.Repositories;

namespace AndrewEhloOrg.TestE.Data.PostgreSql;

public class DesignTimeDbContextFactory : IDesignTimeDbContextFactory<TestEDbContext>
{
    public TestEDbContext CreateDbContext(string[] args)
    {
        var builder = new DbContextOptionsBuilder<TestEDbContext>();
        var connectionString = args.Length != 0 ? args[0] : "Server=localhost;Username=virto;Password=virto;Database=VirtoCommerce3;";

        builder.UseNpgsql(
            connectionString,
            options => options.MigrationsAssembly(typeof(PostgreSqlDataAssemblyMarker).Assembly.GetName().Name));

        return new TestEDbContext(builder.Options);
    }
}
