class Carousel {
  container!: HTMLElement;
  slides: HTMLElement[] = [];
  dots: HTMLElement[] = [];
  prevBtn: HTMLElement | null = null;
  nextBtn: HTMLElement | null = null;
  currentSlide: number = 0;
  totalSlides: number = 0;
  intervalId: any;

  constructor(containerId: string) {
    const element = document.getElementById(containerId);
    if (!element) return; // Container might not exist (e.g. valid for hidden viewports if logic separates them, or just safety)

    this.container = element;
    // Scope queries to this container
    this.slides = Array.from(this.container.querySelectorAll("[data-slide]"));
    this.dots = Array.from(this.container.querySelectorAll("[data-dot]"));
    this.prevBtn = this.container.querySelector("[data-prev]");
    this.nextBtn = this.container.querySelector("[data-next]");

    this.totalSlides = this.slides.length;

    if (this.totalSlides === 0) return;

    this.init();
  }

  init() {
    // Arrow listeners
    if (this.prevBtn)
      this.prevBtn.addEventListener("click", () =>
        this.showSlide(this.currentSlide - 1)
      );
    if (this.nextBtn)
      this.nextBtn.addEventListener("click", () =>
        this.showSlide(this.currentSlide + 1)
      );

    // Dot listeners
    this.dots.forEach((dot, index) => {
      dot.addEventListener("click", () => this.showSlide(index));
    });

    // Auto-play
    this.startAutoPlay();

    // Initial render
    this.showSlide(0);
  }

  showSlide(index: number) {
    this.currentSlide = (index + this.totalSlides) % this.totalSlides;

    // Update slides visibility
    this.slides.forEach((slide, i) => {
      if (i === this.currentSlide) {
        slide.classList.remove("opacity-0", "pointer-events-none");
        slide.classList.add("opacity-100", "z-10");
      } else {
        slide.classList.remove("opacity-100", "z-10");
        slide.classList.add("opacity-0", "pointer-events-none");
      }
    });

    // Update dots
    this.dots.forEach((dot, i) => {
      if (i === this.currentSlide) {
        dot.classList.add("bg-ink");
        dot.classList.remove("bg-ink/20");
      } else {
        dot.classList.remove("bg-ink");
        dot.classList.add("bg-ink/20");
      }
    });

    // Reset timer on manual interaction
    this.resetAutoPlay();
  }

  startAutoPlay() {
    this.intervalId = setInterval(() => {
      this.showSlide(this.currentSlide + 1);
    }, 5000);
  }

  resetAutoPlay() {
    clearInterval(this.intervalId);
    this.startAutoPlay();
  }
}

// Initialize carousels when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const initCarousels = () => {
    // Look for all desktop, tablet, and mobile carousel containers
    const desktopCarousels = document.querySelectorAll('.desktop-carousel-container');
    const tabletCarousels = document.querySelectorAll('.tablet-carousel-container');
    const mobileCarousels = document.querySelectorAll('.mobile-carousel-container');

    desktopCarousels.forEach(container => {
        new Carousel(container.id);
    });
    tabletCarousels.forEach(container => {
        new Carousel(container.id);
    });
    mobileCarousels.forEach(container => {
        new Carousel(container.id);
    });
  };

  initCarousels();

  // Handle Astro's View Transitions if they exist
  document.addEventListener("astro:after-swap", initCarousels);
});
