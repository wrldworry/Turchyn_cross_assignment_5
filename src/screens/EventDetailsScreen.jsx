import React, { useCallback, useEffect, useState } from 'react';
import { Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import ScreenContainer from '../components/ScreenContainer';
import { fetchEventById } from '../api/eventsApi';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { SCREENS } from '../constants/screens';

export default function EventDetailsScreen({ route, navigation }) {
  const eventId = route.params?.eventId;
  const eventPreview = route.params?.eventPreview;
  const [event, setEvent] = useState(eventPreview || null);
  const [loading, setLoading] = useState(!eventPreview);
  const [error, setError] = useState('');
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const imageHeight = isLandscape ? 210 : 280;

  const loadDetails = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const result = await fetchEventById(eventId);
      setEvent(result);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [eventId]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  if (loading && !event) {
    return (
      <ScreenContainer>
        <LoadingState text="Loading event details..." />
      </ScreenContainer>
    );
  }

  if (error && !event) {
    return (
      <ScreenContainer>
        <ErrorState message={error} onRetry={loadDetails} />
      </ScreenContainer>
    );
  }

  if (!event) {
    return (
      <ScreenContainer>
        <ErrorState message="eventId was not passed through route.params." onRetry={() => navigation.goBack()} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scroll>
      <View style={styles.card}>
        <Image source={{ uri: event.imageUrl }} style={[styles.image, { height: imageHeight }]} resizeMode="cover" />
        <View style={styles.metaRow}>
          <Text style={styles.category}>{event.category}</Text>
          <Text style={styles.rating}>★ {event.rating}</Text>
        </View>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.price}>{event.price}</Text>
        <Text style={styles.description}>{event.description}</Text>
        <Text style={styles.note}>
          API id {eventId} was passed from Home with navigation.navigate() and read from route.params.
        </Text>
        {error ? <Text style={styles.warning}>Latest refresh failed: {error}</Text> : null}
        <CustomButton title="Back to API events" icon="home-outline" fullWidth onPress={() => navigation.navigate(SCREENS.DRAWER_ROOT)} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bg,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  image: {
    width: '100%',
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryLight,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    color: COLORS.primary,
    fontWeight: '900',
  },
  rating: {
    color: COLORS.muted,
    fontWeight: '800',
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.text,
    lineHeight: 30,
  },
  price: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.primary,
  },
  description: {
    color: COLORS.muted,
    lineHeight: 22,
  },
  note: {
    color: COLORS.text,
    lineHeight: 21,
    fontWeight: '700',
  },
  warning: {
    color: COLORS.danger,
    fontWeight: '700',
  },
});
