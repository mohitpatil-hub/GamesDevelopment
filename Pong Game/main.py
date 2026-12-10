from turtle import Screen
from paddle import Paddle
from ball import Ball
from scoreboard import Scoreboard
import time
screen = Screen()
screen.setup(width=800, height=600)
screen.bgcolor("black")
screen.title("Pong Game")
screen.tracer(0)

l_paddle = Paddle(-350,0)
r_paddle = Paddle(350,0)
ball = Ball()
scoreboard = Scoreboard()

screen.listen()
screen.onkey(r_paddle.go_up, "Up")
screen.onkey(r_paddle.go_down, "Down")
screen.onkey(l_paddle.go_up, "w")
screen.onkey(l_paddle.go_down, "s")

game_is_on = True
while game_is_on:
    time.sleep(ball.move_speed)
    screen.update()
    ball.move()

    if ball.ycor() > 280 or ball.ycor() < -280:
        ball.bounce_y()

    if ball.distance(l_paddle) < 51 and ball.xcor() < -330 :
        ball.bounce_x()

    if ball.distance(r_paddle) < 51 and ball.xcor() > 330 :
        ball.bounce_x()

    if ball.xcor()> 380:
        ball.reset_ball()
        scoreboard.l_scores()

    if ball.xcor()< -380:
        ball.reset_ball()
        scoreboard.r_scores()




screen.exitonclick()