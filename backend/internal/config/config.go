package config

import (
	"fmt"
	"log"

	"github.com/spf13/viper"
)

type Config struct {
	Server   ServerConfig   `mapstructure:",squash"`
	Database DatabaseConfig `mapstructure:",squash"`
	SMTP     SMTPConfig     `mapstructure:",squash"`
}

type ServerConfig struct {
	Port string `mapstructure:"SERVER_PORT"`
}

type DatabaseConfig struct {
	Host     string `mapstructure:"DB_HOST"`
	Port     int    `mapstructure:"DB_PORT"`
	User     string `mapstructure:"DB_USER"`
	Password string `mapstructure:"DB_PASSWORD"`
	Name     string `mapstructure:"DB_NAME"`
	SSLMode  string `mapstructure:"DB_SSLMODE"`
}

type SMTPConfig struct {
	Host      string `mapstructure:"SMTP_HOST"`
	Port      string `mapstructure:"SMTP_PORT"`
	User      string `mapstructure:"SMTP_USER"`
	Password  string `mapstructure:"SMTP_PASSWORD"`
	To        string `mapstructure:"CONTACT_EMAIL"`
	RateLimit int    `mapstructure:"CONTACT_RATE_LIMIT"`
}

func (d DatabaseConfig) DSN() string {
	return fmt.Sprintf("postgres://%s:%s@%s:%d/%s?sslmode=%s",
		d.User, d.Password, d.Host, d.Port, d.Name, d.SSLMode)
}

func LoadConfig() *Config {
	viper.SetConfigFile(".env") //need to run from backend folder

	for _, key := range []string{"SERVER_PORT", "DB_HOST", "DB_PORT", "DB_USER", "DB_PASSWORD", "DB_NAME", "DB_SSLMODE", "SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASSWORD", "CONTACT_EMAIL", "CONTACT_RATE_LIMIT"} {
		_ = viper.BindEnv(key)
	}

	viper.SetDefault("CONTACT_RATE_LIMIT", 5)

	if err := viper.ReadInConfig(); err != nil {
		log.Printf("Warning: No .env file found, using system environment variables: %v", err)
	}

	var cfg Config
	if err := viper.Unmarshal(&cfg); err != nil {
		log.Fatalf("Unable to decode into struct: %v", err)
	}

	return &cfg
}
