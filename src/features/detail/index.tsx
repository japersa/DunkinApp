import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { useTheme } from '../../theme';
import { useDetailState, useAppDispatch } from '../../shared/hooks';
import { fetchDetailItem, fetchRelatedItems, toggleBookmark, toggleLike, clearDetail } from './detailSlice';
import { Button, Card } from '../../shared/components';
import { RootStackParamList } from '../../types';

type DetailScreenRouteProp = RouteProp<RootStackParamList, 'Detail'>;

const DetailScreen: React.FC = () => {
  const route = useRoute<DetailScreenRouteProp>();
  const navigation = useNavigation();
  const { theme } = useTheme();
  const { item, relatedItems, loading, error, isBookmarked, isLiked, likeCount } = useDetailState();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const { id } = route.params;
    dispatch(fetchDetailItem(id));
    dispatch(fetchRelatedItems(id));

    return () => {
      dispatch(clearDetail());
    };
  }, [dispatch, route.params, route.params.id]);

  const handleBookmarkPress = () => {
    dispatch(toggleBookmark());
  };

  const handleLikePress = () => {
    dispatch(toggleLike());
  };

  const handleRelatedItemPress = (relatedItem: any) => {
    (navigation as any).navigate('Detail', { id: relatedItem.id, title: relatedItem.title });
  };

  if (loading && !item) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (error && !item) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: theme.colors.error }]}>
            {error}
          </Text>
          <Button
            title="Go Back"
            onPress={() => navigation.goBack()}
            variant="primary"
            size="medium"
          />
        </View>
      </View>
    );
  }

  if (!item) {
    return null;
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Card shadow="small" borderRadius="medium">
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {item.title}
          </Text>
          <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
            {item.description}
          </Text>
        </View>

        <View style={styles.metaInfo}>
          <View style={styles.authorInfo}>
            <Text style={[styles.authorLabel, { color: theme.colors.textSecondary }]}>
              By {item.author.name}
            </Text>
            <Text style={[styles.dateText, { color: theme.colors.textTertiary }]}>
              {new Date(item.createdAt).toLocaleDateString()}
            </Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            onPress={handleLikePress}
            style={[styles.actionButton, { borderColor: theme.colors.border }]}
          >
            <Text style={[styles.actionText, { color: isLiked ? theme.colors.primary : theme.colors.textSecondary }]}>
              {isLiked ? '❤️' : '🤍'} {likeCount}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleBookmarkPress}
            style={[styles.actionButton, { borderColor: theme.colors.border }]}
          >
            <Text style={[styles.actionText, { color: isBookmarked ? theme.colors.primary : theme.colors.textSecondary }]}>
              {isBookmarked ? '🔖' : '📖'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={[styles.contentText, { color: theme.colors.text }]}>
            {item.content}
          </Text>
        </View>

        {item.tags.length > 0 && (
          <View style={styles.tags}>
            {item.tags.map((tag: string, index: number) => (
              <View
                key={index}
                style={[styles.tag, { backgroundColor: theme.colors.backgroundSecondary }]}
              >
                <Text style={[styles.tagText, { color: theme.colors.textSecondary }]}>
                  #{tag}
                </Text>
              </View>
            ))}
          </View>
        )}
      </Card>

      {relatedItems.length > 0 && (
        <View style={styles.relatedSection}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Related Items
          </Text>
          {relatedItems.map((relatedItem: any) => (
            <TouchableOpacity
              key={relatedItem.id}
              onPress={() => handleRelatedItemPress(relatedItem)}
              style={styles.relatedItem}
              activeOpacity={0.7}
            >
              <Card shadow="small" borderRadius="small">
                <View style={styles.relatedItemContent}>
                  <Text style={[styles.relatedItemTitle, { color: theme.colors.text }]}>
                    {relatedItem.title}
                  </Text>
                  <Text style={[styles.relatedItemDescription, { color: theme.colors.textSecondary }]}>
                    {relatedItem.description}
                  </Text>
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  metaInfo: {
    marginBottom: 16,
  },
  authorInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  authorLabel: {
    fontSize: 14,
  },
  dateText: {
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 8,
  },
  actionText: {
    fontSize: 14,
    marginLeft: 4,
  },
  content: {
    marginBottom: 24,
  },
  contentText: {
    fontSize: 16,
    lineHeight: 24,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 12,
  },
  relatedSection: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  relatedItem: {
    marginBottom: 12,
  },
  relatedItemContent: {
    gap: 8,
  },
  relatedItemTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  relatedItemDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 64,
    gap: 16,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default DetailScreen; 