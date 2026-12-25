package httpserver

import (
	"net/http"
	"time"

	"github.com/MalikSaddique/Portfolio_/backend/internal/transport/httpserver/handler"
	"github.com/MalikSaddique/Portfolio_/backend/internal/transport/httpserver/middleware"
	"github.com/labstack/echo/v4"
	echomiddleware "github.com/labstack/echo/v4/middleware"
	"golang.org/x/time/rate"
)

func SetupRoutes(e *echo.Echo, contactHandler *handler.Handler, rateLimit int) {
	e.Use(middleware.Middleware()...)

	e.GET("/health", func(c echo.Context) error {
		return c.JSON(http.StatusOK, map[string]string{
			"status": "healthy",
		})
	})

	v1 := e.Group("/api/v1")

	contactGroup := v1.Group("/contact")
	contactGroup.Use(echomiddleware.RateLimiterWithConfig(echomiddleware.RateLimiterConfig{
		Skipper: echomiddleware.DefaultSkipper,
		Store: echomiddleware.NewRateLimiterMemoryStoreWithConfig(
			echomiddleware.RateLimiterMemoryStoreConfig{
				Rate:      rate.Limit(float64(rateLimit) / 60.0),
				Burst:     rateLimit,
				ExpiresIn: 1 * time.Minute,
			},
		),
		IdentifierExtractor: func(c echo.Context) (string, error) {
			return c.RealIP(), nil
		},
		ErrorHandler: func(c echo.Context, err error) error {
			return c.JSON(http.StatusForbidden, map[string]string{"error": "rate limit identifier error"})
		},
		DenyHandler: func(c echo.Context, identifier string, err error) error {
			return c.JSON(http.StatusTooManyRequests, map[string]string{
				"error": "Too many requests. Please try again later.",
			})
		},
	}))
	contactGroup.POST("", contactHandler.SubmitContact)
}
