package service

import (
	"context"
	"fmt"
	"log"
	"regexp"
	"strings"

	"github.com/MalikSaddique/Portfolio_/backend/internal/domain"
)

var emailRegex = regexp.MustCompile(`^[^\s@]+@[^\s@]+\.[^\s@]+$`)

func (s *Service) ProcessSubmission(ctx context.Context, sub domain.ContactSubmission) error {
	name := strings.TrimSpace(sub.Name)
	if name == "" || len(name) > 200 {
		return fmt.Errorf("name is required and must be under 200 characters")
	}

	email := strings.TrimSpace(sub.Email)
	if !emailRegex.MatchString(email) {
		return fmt.Errorf("invalid email address")
	}

	message := strings.TrimSpace(sub.Message)
	if message == "" {
		return fmt.Errorf("message is required")
	}
	if len(message) > 5000 {
		return fmt.Errorf("message must be under 5000 characters")
	}

	sub.Name, sub.Email, sub.Message = name, email, message

	log.Printf("[Contact] Valid submission from %s <%s> (IP: %s)", name, email, sub.IP)

	if err := s.repo.Save(ctx, sub); err != nil {
		log.Printf("[Contact] Failed to save to DB: %v", err)
	}

	go s.sendMail(sub)

	return nil
}
