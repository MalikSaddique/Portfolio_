package postgres

import (
	"context"
	"fmt"

	"github.com/MalikSaddique/Portfolio_/backend/internal/domain"
)

func (r *Repository) Save(ctx context.Context, sub domain.ContactSubmission) error {
	_, err := r.db.Exec(ctx,
		`INSERT INTO contact (name, email, message, ip) VALUES ($1, $2, $3, $4)`,
		sub.Name, sub.Email, sub.Message, sub.IP,
	)
	if err != nil {
		return fmt.Errorf("save contact: %w", err)
	}
	return nil
}
