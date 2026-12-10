export const theme = {
    colors: {
        primary: '#6366F1', // Indigo
        secondary: '#A855F7', // Purple
        accent: '#F43F5E', // Rose
        background: '#0F172A', // Slate 900
        surface: '#1E293B', // Slate 800
        text: '#F8FAFC', // Slate 50
        textMuted: '#94A3B8', // Slate 400
        success: '#10B981', // Emerald
        warning: '#F59E0B', // Amber
        error: '#EF4444', // Red
        border: '#334155', // Slate 700
    },
    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
    },
    borderRadius: {
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        full: 9999,
    },
    // New premium styling tokens
    shadows: {
        sm: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.15,
            shadowRadius: 3.84,
            elevation: 2,
        },
        md: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 4.65,
            elevation: 8,
        },
        lg: {
            shadowColor: '#6366F1', // Primary colored shadow
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.25,
            shadowRadius: 10,
            elevation: 12,
        },
    },
    gradients: {
        primary: ['#6366F1', '#8B5CF6'], // Indigo to Violet
        accent: ['#F43F5E', '#FB7185'], // Rose to Pink
        success: ['#10B981', '#34D399'], // Emerald to Light Emerald
        surface: ['#1E293B', '#0F172A'], // Slate 800 to 900
        glass: ['rgba(30, 41, 59, 0.7)', 'rgba(15, 23, 42, 0.8)'],
    }
};
