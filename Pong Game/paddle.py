from turtle import Turtle,Screen
screen = Screen()
screen.tracer(0)

class Paddle(Turtle):
    def __init__(self,xcor,ycor):
        super().__init__()
        self.shape("square")
        self.color("white")
        self.shapesize(stretch_wid=5, stretch_len=1)
        self.penup()
        self.goto(xcor, ycor)


    def go_up(self):
        new_y = self.ycor() + 40
        self.goto(self.xcor(), new_y)
        self.screen.update()

    def go_down(self):
        new_y = self.ycor() - 40
        self.goto(self.xcor(), new_y)
        self.screen.update()

