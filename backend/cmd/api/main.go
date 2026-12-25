package main

import (
	"context"
	"log"

	"github.com/MalikSaddique/Portfolio_/backend/internal/config"
	"github.com/MalikSaddique/Portfolio_/backend/internal/repository/postgres"
	"github.com/MalikSaddique/Portfolio_/backend/internal/service"
	"github.com/MalikSaddique/Portfolio_/backend/internal/transport/httpserver"
	"github.com/MalikSaddique/Portfolio_/backend/internal/transport/httpserver/handler"
	"github.com/labstack/echo/v4"
)

func main() {
	cfg := config.LoadConfig()

	db, err := postgres.Connect(context.Background(), cfg.Database.DSN())
	if err != nil {
		log.Fatalf("Unable to connect to database: %v", err)
	}
	repo := postgres.NewRepository(db)
	service := service.NewService(repo, &cfg.SMTP)
	handler := handler.NewHandler(service)

	e := echo.New()
	httpserver.SetupRoutes(e, handler, cfg.SMTP.RateLimit)

	e.Logger.Fatal(e.Start(":" + cfg.Server.Port))
}
