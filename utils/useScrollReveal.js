function useScrollReveal(options = {}) {
    const [isVisible, setIsVisible] = React.useState(false);
    const ref = React.useRef(null);

    React.useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                // Optional: Stop observing once revealed
                if (ref.current) observer.unobserve(ref.current);
            }
        }, {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px",
            ...options
        });

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [options]);

    return [ref, isVisible];
}

window.useScrollReveal = useScrollReveal;