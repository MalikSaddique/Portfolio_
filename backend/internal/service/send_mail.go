package service

import (
	"bytes"
	"fmt"
	"log"
	"mime"
	"mime/quotedprintable"
	"net/mail"
	"net/smtp"

	"github.com/MalikSaddique/Portfolio_/backend/internal/domain"
)

func (s *Service) sendMail(sub domain.ContactSubmission) {
	// Encoding the name and address stops visitors from injecting extra mail headers.
	replyTo := mail.Address{Name: sub.Name, Address: sub.Email}
	subject := mime.QEncoding.Encode("utf-8", "Portfolio contact from "+sub.Name)

	var msg bytes.Buffer
	fmt.Fprintf(&msg, "From: %s\r\nTo: %s\r\nReply-To: %s\r\nSubject: %s\r\n", s.smtp.User, s.smtp.To, replyTo.String(), subject)
	msg.WriteString("MIME-Version: 1.0\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n")

	body := quotedprintable.NewWriter(&msg)
	fmt.Fprintf(body, "Name: %s\nEmail: %s\n\n%s\n", sub.Name, sub.Email, sub.Message)
	body.Close()

	auth := smtp.PlainAuth("", s.smtp.User, s.smtp.Password, s.smtp.Host)
	if err := smtp.SendMail(s.smtp.Host+":"+s.smtp.Port, auth, s.smtp.User, []string{s.smtp.To}, msg.Bytes()); err != nil {
		log.Printf("[Contact] Failed to send email: %v", err)
		return
	}
	log.Println("[Contact] Email sent")
}
