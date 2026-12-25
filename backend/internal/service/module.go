package service

import (
	"github.com/MalikSaddique/Portfolio_/backend/internal/config"
	"github.com/MalikSaddique/Portfolio_/backend/internal/repository/postgres"
)

type Service struct {
	repo *postgres.Repository
	smtp *config.SMTPConfig
}

func NewService(repo *postgres.Repository, cfg *config.SMTPConfig) *Service {
	return &Service{
		repo: repo,
		smtp: cfg,
	}
}
