using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

// 1. Register MVC controllers
builder.Services.AddControllers();

// 2. Register Swagger generator
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// 3. Configure middleware
if (app.Environment.IsDevelopment())
{
    app.UseSwagger(); // Serves /swagger/v1/swagger.json
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();
app.Run();
