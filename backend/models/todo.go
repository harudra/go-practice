package models

type Todo struct {
	ID     uint   `gorm:"primaryKey"`
	Task   string `json:"task"`
	Status bool   `json:"status"`
}
