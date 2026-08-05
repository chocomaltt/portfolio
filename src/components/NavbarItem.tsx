import React, { useState, useEffect } from 'react';

interface NavbarScrollProps {
    children: React.ReactNode;
}

export function NavbarScroll({ children }: NavbarScrollProps) {
    useEffect(() => {
        let prevScrollPos = window.pageYOffset;
        const navbar = document.getElementById('navbar')?.querySelector('nav');
        
        if (!navbar) return;
        
        // Add transition CSS if not already present in your CSS
        navbar.style.transition = 'transform 0.3s ease-in-out';
        
        const handleScroll = () => {
            const currentScrollPos = window.pageYOffset;
            
            // Show when scrolling up or at top, hide when scrolling down
            if (prevScrollPos > currentScrollPos || currentScrollPos < 10) {
                navbar.style.transform = 'translateY(0)';
            } else {
                navbar.style.transform = 'translateY(150%)'; // Move down (out of view)
            }
            
            prevScrollPos = currentScrollPos;
        };

        window.addEventListener('scroll', handleScroll);
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return <>{children}</>;
}

// Your existing NavbarItem component remains unchanged
interface NavbarItemProps {
    href: string;
    label: string;
}

export default function NavbarItem({ href, label }: NavbarItemProps) {
    const [isActive, setIsActive] = useState(false);
    const sectionId = href.replace('#', '');

    useEffect(() => {
        const section = document.getElementById(sectionId);
        if (!section) {
            console.warn(`Section with id ${sectionId} not found`);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsActive(entry.isIntersecting);
            },
            {
                threshold: [0.1, 0.2, 0.5, 0.8],
                rootMargin: '-20% 0px -20% 0px',
            }
        );

        observer.observe(section);

        return () => {
            observer.unobserve(section);
            observer.disconnect();
        };
    }, [sectionId]);

    return (
        <li onClick={() => document.getElementById(sectionId + "1")?.click()}>
            <a 
                id={sectionId + "1"} 
                href={href} 
                className={`backdrop-blur-[4px] px-2.5 sm:px-3 md:px-4 py-2 md:py-3 rounded-[64px] text-xs sm:text-sm md:text-base font-medium text-neutral-900 hover:bg-neutral-100 transition-colors duration-200 ${isActive ? 'bg-neutral-100' : ''}`}
                style={{ letterSpacing: '-0.32px', lineHeight: '1.2' }}
            >
                {label}
            </a>
        </li>
    );
}