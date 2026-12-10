from turtle import Turtle,Screen
from food import Food
from scoreboard import Scoreboard
from snake import Snake
import time
screen=Screen()
screen.bgcolor("black")
screen.setup(width=700,height=700)
screen.title("Snake Game")
screen.tracer(0)
snake=Snake()
food=Food()
scoreboard=Scoreboard()
screen.listen()
screen.onkey(snake.up ,"w")
screen.onkey(snake.down, "s")
screen.onkey(snake.left, "a")
screen.onkey(snake.right, "d")


game_is_on=True
while game_is_on:
    screen.update()
    time.sleep(0.1)
    snake.move_snake()

    if snake.head.distance(food) < 15:
        food.refresh()
        snake.extend()
        scoreboard.increase_score()

    if snake.head.xcor()>330 or snake.head.ycor()>330 or snake.head.xcor()<-330 or snake.head.ycor()<-330:
        game_is_on=False
        scoreboard.game_over()

    for segments in snake.segments:
        if segments == snake.head :
            pass
        elif snake.head.distance(segments)<10:
            game_is_on=False
            scoreboard.game_over()
screen.exitonclick()