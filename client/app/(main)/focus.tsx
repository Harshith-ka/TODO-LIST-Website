import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming, withSequence, Easing } from 'react-native-reanimated';
import { theme } from '../../src/theme/theme.js';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

type TimerModeKey = 'POMODORO' | 'SHORT_BREAK' | 'LONG_BREAK';

interface TimerConfig {
    label: string;
    time: number;
    colors: string[];
}

const TIMER_MODES: Record<TimerModeKey, TimerConfig> = {
    POMODORO: { label: 'Focus', time: 25 * 60, colors: theme.gradients.primary },
    SHORT_BREAK: { label: 'Short Break', time: 5 * 60, colors: theme.gradients.success || [theme.colors.success, '#34D399'] },
    LONG_BREAK: { label: 'Long Break', time: 15 * 60, colors: ['#3B82F6', '#60A5FA'] },
};

export default function FocusScreen() {
    const [mode, setMode] = useState<TimerModeKey>('POMODORO');
    const [timeLeft, setTimeLeft] = useState(TIMER_MODES['POMODORO'].time);
    const [isActive, setIsActive] = useState(false);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Animation values
    const scale = useSharedValue(1);
    const opacity = useSharedValue(1);

    const pulseStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
            opacity: opacity.value,
        };
    });

    useEffect(() => {
        if (isActive) {
            scale.value = withRepeat(
                withSequence(
                    withTiming(1.05, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
                    withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
                ),
                -1,
                true
            );
            opacity.value = withRepeat(
                withSequence(
                    withTiming(0.8, { duration: 1000 }),
                    withTiming(1, { duration: 1000 })
                ),
                -1,
                true
            );
        } else {
            scale.value = withTiming(1);
            opacity.value = withTiming(1);
        }
    }, [isActive]);

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            handleTimerComplete();
        } else {
            if (timerRef.current) clearInterval(timerRef.current);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isActive, timeLeft]);

    const handleTimerComplete = () => {
        Vibration.vibrate([0, 500, 200, 500]);
        setIsActive(false);
        // Add completion to stats later
    };

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(TIMER_MODES[mode].time);
    };

    const switchMode = (newMode: TimerModeKey) => {
        setIsActive(false);
        setMode(newMode);
        setTimeLeft(TIMER_MODES[newMode].time);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <LinearGradient
            colors={theme.gradients.surface as [string, string, ...string[]]}
            style={styles.container}
        >
            <View style={styles.header}>
                <Text style={styles.title}>Focus Timer</Text>
            </View>

            <View style={styles.modeContainer}>
                {(Object.keys(TIMER_MODES) as TimerModeKey[]).map((m) => (
                    <TouchableOpacity
                        key={m}
                        style={[styles.modeBtn, mode === m && styles.modeBtnActive]}
                        onPress={() => switchMode(m)}
                    >
                        <Text style={[styles.modeText, mode === m && styles.modeTextActive]}>
                            {TIMER_MODES[m].label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <View style={styles.timerContainer}>
                <Animated.View style={[styles.timerWrapper, pulseStyle]}>
                    <LinearGradient
                        colors={TIMER_MODES[mode].colors as [string, string, ...string[]]}
                        style={[styles.timerCircle, theme.shadows.lg]}
                    >
                        <View style={styles.timerInner}>
                            <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
                            <Text style={styles.modeLabel}>{TIMER_MODES[mode].label}</Text>
                        </View>
                    </LinearGradient>
                </Animated.View>
            </View>

            <View style={styles.controls}>
                <TouchableOpacity style={styles.resetBtn} onPress={resetTimer}>
                    <RotateCcw size={28} color={theme.colors.textMuted} />
                </TouchableOpacity>

                <TouchableOpacity style={[styles.playBtn, theme.shadows.md]} onPress={toggleTimer}>
                    <LinearGradient
                        colors={TIMER_MODES[mode].colors as [string, string, ...string[]]}
                        style={styles.playGradient}
                    >
                        {isActive ? (
                            <Pause size={32} color="white" fill="white" />
                        ) : (
                            <Play size={32} color="white" fill="white" />
                        )}
                    </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity style={styles.statsBtn}>
                    <Brain size={28} color={theme.colors.textMuted} />
                </TouchableOpacity>
            </View>

            <View style={styles.footer}>
                <Coffee size={20} color={theme.colors.textMuted} />
                <Text style={styles.footerText}>Stay focused, you're doing great!</Text>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 60,
    },
    header: {
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    modeContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        marginBottom: theme.spacing.xl * 2,
    },
    modeBtn: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    modeBtnActive: {
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    modeText: {
        color: theme.colors.textMuted,
        fontWeight: '600',
    },
    modeTextActive: {
        color: theme.colors.text,
    },
    timerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.xl * 2,
    },
    timerWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    timerCircle: {
        width: 280,
        height: 280,
        borderRadius: 140,
        padding: 5,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    timerInner: {
        flex: 1,
        borderRadius: 135,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
    timerText: {
        fontSize: 64,
        fontWeight: 'bold',
        color: theme.colors.text,
        fontVariant: ['tabular-nums'],
    },
    modeLabel: {
        fontSize: 16,
        color: theme.colors.textMuted,
        textTransform: 'uppercase',
        letterSpacing: 2,
        marginTop: 8,
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
    },
    playBtn: {
        width: 80,
        height: 80,
        borderRadius: 40,
        overflow: 'hidden',
        elevation: 5,
    },
    playGradient: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    resetBtn: {
        padding: 12,
    },
    statsBtn: {
        padding: 12,
    },
    footer: {
        position: 'absolute',
        bottom: 120,
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    footerText: {
        color: theme.colors.textMuted,
        fontSize: 14,
        fontStyle: 'italic',
    },
});
