package main

import (
	"net/http"

	"todo-api/controllers"
	"todo-api/database"

	"github.com/gin-gonic/gin"
)

func main() {
	database.InitDatabase()

	router := gin.Default()

	router.Use(func(c *gin.Context) {
		c.Writer.Header().Set(
			"Access-Control-Allow-Origin",
			"http://localhost:5173",
		)
		c.Writer.Header().Set(
			"Access-Control-Allow-Methods",
			"GET, POST, PUT, DELETE, OPTIONS",
		)
		c.Writer.Header().Set(
			"Access-Control-Allow-Headers",
			"Content-Type, Authorization",
		)

		// プリフライトリクエストへの応答
		if c.Request.Method == http.MethodOptions {
			c.AbortWithStatus(http.StatusNoContent)
			return
		}

		c.Next()
	})

	router.GET("/api/todos", controllers.GetTodos)
	router.POST("/api/todos", controllers.CreateTodo)
	router.POST("/api/login", controllers.Login)

	if err := router.Run(":8080"); err != nil {
		panic(err)
	}
}
