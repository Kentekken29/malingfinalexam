import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const motionMedia = gsap.matchMedia();

motionMedia.add(
	{
		motion: '(prefers-reduced-motion: no-preference)',
		compact: '(max-width: 700px)',
	},
	({ conditions }) => {
		if (!conditions.motion) return;

		const offset = conditions.compact ? 16 : 28;
		const progressBar = document.querySelector('.scroll-progress');

		if (progressBar) {
			gsap.to(progressBar, {
				scaleX: 1,
				ease: 'none',
				scrollTrigger: {
					trigger: document.documentElement,
					start: 'top top',
					end: 'max',
					scrub: true,
				},
			});
		}

		const homeHero = document.querySelector('.hero');

		if (homeHero) {
			const intro = gsap.timeline({ defaults: { ease: 'power2.out' } });
			const heroImage = homeHero.querySelector('.hero-image');
			const introElements = homeHero.querySelectorAll(
				'.eyebrow, h1, .hero-tagline, .primary-button',
			);

			if (heroImage) {
				intro.fromTo(
					heroImage,
					{ scale: 1.06 },
					{ scale: 1, duration: 1.2 },
					0,
				);
			}

			if (introElements.length) {
				intro.from(
					introElements,
					{ autoAlpha: 0, y: offset, duration: 0.7, stagger: 0.12 },
					0.12,
				);
			}
		}

		const pageHeader = document.querySelector('.page-header');

		if (pageHeader) {
			const headerImage = pageHeader.querySelector('.page-header-image');
			const headerCopy = pageHeader.querySelectorAll('.page-header-copy > *');

			if (headerImage) {
				gsap.fromTo(
					headerImage,
					{ scale: 1.04 },
					{ scale: 1, duration: 1.1, ease: 'power2.out' },
				);
			}

			if (headerCopy.length) {
				gsap.from(headerCopy, {
					autoAlpha: 0,
					y: offset,
					duration: 0.7,
					stagger: 0.12,
					ease: 'power2.out',
				});
			}
		}

		gsap.utils.toArray('.reveal').forEach((element) => {
			gsap.from(element, {
				autoAlpha: 0,
				y: offset,
				duration: 0.72,
				ease: 'power2.out',
				scrollTrigger: {
					trigger: element,
					start: 'top 88%',
					toggleActions: 'play none none reverse',
				},
			});
		});
	},
);
