import pygame
import random

# Game constants
WIDTH, HEIGHT = 400, 600
PIPE_WIDTH = 60
PIPE_GAP = 150
BIRD_SIZE = 30
GRAVITY = 0.5
FLAP_STRENGTH = -10
SPEED = 3

pygame.init()
screen = pygame.display.set_mode((WIDTH, HEIGHT))
clock = pygame.time.Clock()
font = pygame.font.SysFont(None, 36)

def draw_text(text, x, y):
    img = font.render(text, True, (255, 255, 255))
    screen.blit(img, (x, y))

class Pipe:
    def __init__(self, x):
        self.x = x
        self.top_height = random.randint(50, HEIGHT - PIPE_GAP - 50)

    def update(self):
        self.x -= SPEED
        if self.x < -PIPE_WIDTH:
            self.x = WIDTH
            self.top_height = random.randint(50, HEIGHT - PIPE_GAP - 50)

    def collides(self, bird_rect):
        top_rect = pygame.Rect(self.x, 0, PIPE_WIDTH, self.top_height)
        bottom_rect = pygame.Rect(
            self.x, self.top_height + PIPE_GAP, PIPE_WIDTH, HEIGHT - self.top_height - PIPE_GAP
        )
        return bird_rect.colliderect(top_rect) or bird_rect.colliderect(bottom_rect)

    def draw(self):
        pygame.draw.rect(screen, (0, 255, 0), (self.x, 0, PIPE_WIDTH, self.top_height))
        pygame.draw.rect(screen, (0, 255, 0), (self.x, self.top_height + PIPE_GAP, PIPE_WIDTH, HEIGHT - self.top_height - PIPE_GAP))


def main():
    bird_y = HEIGHT // 2
    bird_vel = 0
    score = 0
    pipes = [Pipe(WIDTH + i * (WIDTH // 2)) for i in range(2)]
    running = True

    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            if event.type == pygame.KEYDOWN and event.key == pygame.K_SPACE:
                bird_vel = FLAP_STRENGTH

        bird_vel += GRAVITY
        bird_y += bird_vel
        bird_rect = pygame.Rect(50, bird_y, BIRD_SIZE, BIRD_SIZE)

        screen.fill((0, 0, 0))

        for pipe in pipes:
            pipe.update()
            if pipe.x + PIPE_WIDTH == 50:
                score += 1
            pipe.draw()
            if pipe.collides(bird_rect):
                running = False

        if bird_y < 0 or bird_y + BIRD_SIZE > HEIGHT:
            running = False

        pygame.draw.rect(screen, (255, 255, 0), bird_rect)
        draw_text(f"Score: {score}", 10, 10)
        pygame.display.flip()
        clock.tick(60)

    draw_text("Game Over", WIDTH // 2 - 80, HEIGHT // 2 - 20)
    pygame.display.flip()
    pygame.time.wait(2000)

if __name__ == "__main__":
    main()
