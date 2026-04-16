using DevIO.Api.Extensions;
using Elmah.Io.Extensions.Logging;

namespace DevIO.Api.Configuration
{
    public static class LoggerConfig
    {
        public static IServiceCollection AddLoggingConfig(this IServiceCollection services, IConfiguration configuration)
        {
            services.AddElmahIo(o =>
            {
                o.ApiKey = "388dd3a277cb44c4aa128b5c899a3106";
                o.LogId = new Guid("c468b2b8-b35d-4f1a-849d-f47b60eef096");
            });

            // caso queira logar algo específico, como um erro, basta usar o logger do .net core normalmente, e ele irá logar no elmah.io
            //services.AddLogging(builder =>
            //{
            //    builder.AddElmahIo(options =>
            //    {
            //        options.ApiKey = "388dd3a277cb44c4aa128b5c899a3106";
            //        options.LogId = new Guid("c468b2b8-b35d-4f1a-849d-f47b60eef096");
            //    });
            //    builder.AddFilter<ElmahIoLoggerProvider>(null, LogLevel.Warning);
            //});

            services.AddHealthChecks()
                .AddElmahIoPublisher(options =>
                {
                    options.ApiKey = "388dd3a277cb44c4aa128b5c899a3106";
                    options.LogId = new Guid("c468b2b8-b35d-4f1a-849d-f47b60eef096");
                    options.HeartbeatId = "API Fornecedores";

                })
                // adiciona uma verificação personalizada para o banco de dados, utilizando a classe SqlServerHealthCheck que implementa IHealthCheck
                //posso criar outros arquivos de verificação personalizada, como por exemplo, para verificar a disponibilidade de um serviço externo, ou para verificar a existência de um arquivo, etc.
                .AddCheck("Produtos", new SqlServerHealthCheck(configuration.GetConnectionString("DefaultConnection")))
                // adiciona uma verificação personalizada para o banco de dados, utilizando a extensão AddSqlServer, que já implementa a verificação de conexão com o banco de dados SQL Server
                .AddSqlServer(configuration.GetConnectionString("DefaultConnection"), name: "BancoSQL");

            // Configuração do HealthChecksUI pagina para exibir o status das verificações de saúde, utilizando o mesmo banco de dados SQL Server para armazenar os resultados das verificações
            //pagina acessando https://localhost:5001/api/hc-ui
            // json do log http://localhost:5001/api/hc
            services.AddHealthChecksUI()
                .AddSqlServerStorage(configuration.GetConnectionString("DefaultConnection"));

            return services;
        }

        public static IApplicationBuilder UseLoggingConfiguration(this IApplicationBuilder app)
        {
            app.UseElmahIo();

            return app;
        }
    }
}