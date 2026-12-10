import turtle


SCREEN_WIDTH = 700
SCREEN_HEIGHT = 700

BOUNDARY_SIZE = 340


def setup_screen():

    screen = turtle.Screen()
    screen.setup(width=SCREEN_WIDTH, height=SCREEN_HEIGHT)
    screen.bgcolor("black")
    screen.title("Snake Game Boundary Example")
    screen.tracer(0)
    return screen


def draw_boundary(screen):

    brick_colours = ["#FF5733", "#33FF57", "#3357FF", "#FF33F5", "#F3FF33", "#33FFF5"]
    brick_size = 20


    brick_coords = BOUNDARY_SIZE - (brick_size / 2)


    border_pen = turtle.Turtle(shape="square")
    border_pen.speed(0)
    border_pen.hideturtle()
    border_pen.penup()

    color_index = 0


    coords = range(-BOUNDARY_SIZE + brick_size, BOUNDARY_SIZE, brick_size)


    for x in coords:
        color = brick_colours[color_index % len(brick_colours)]
        border_pen.color(color)


        border_pen.goto(x, brick_coords)
        border_pen.stamp()


        border_pen.goto(x, -brick_coords)
        border_pen.stamp()

        color_index += 1


    y_coords_inner = range(-BOUNDARY_SIZE + brick_size * 2, BOUNDARY_SIZE - brick_size, brick_size)

    for y in y_coords_inner:
        color = brick_colours[color_index % len(brick_colours)]
        border_pen.color(color)


        border_pen.goto(-brick_coords, y)
        border_pen.stamp()


        border_pen.goto(brick_coords, y)
        border_pen.stamp()

        color_index += 1

    screen.update()



