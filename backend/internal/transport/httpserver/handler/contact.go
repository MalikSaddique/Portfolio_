package handler

import (
	"net/http"

	"github.com/MalikSaddique/Portfolio_/backend/internal/domain"
	"github.com/MalikSaddique/Portfolio_/backend/internal/transport/httpserver/dto"
	"github.com/labstack/echo/v4"
)

func (h *Handler) SubmitContact(c echo.Context) error {
	var req dto.ContactRequest
	if err := c.Bind(&req); err != nil {
		return c.JSON(http.StatusBadRequest, dto.ContactResponse{
			Success: false,
			Message: "Invalid request body",
		})
	}

	submission := domain.ContactSubmission{
		Name:    req.Name,
		Email:   req.Email,
		Message: req.Message,
		IP:      c.RealIP(),
	}

	if err := h.Service.ProcessSubmission(c.Request().Context(), submission); err != nil {
		return c.JSON(http.StatusBadRequest, dto.ContactResponse{
			Success: false,
			Message: err.Error(),
		})
	}

	return c.JSON(http.StatusOK, dto.ContactResponse{
		Success: true,
		Message: "Thank you! Your message has been received.",
	})
}
