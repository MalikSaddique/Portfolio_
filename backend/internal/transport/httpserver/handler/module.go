package handler

import "github.com/MalikSaddique/Portfolio_/backend/internal/service"

type Handler struct {
	Service *service.Service
}

func NewHandler(cs *service.Service) *Handler {
	return &Handler{
		Service: cs,
	}
}
