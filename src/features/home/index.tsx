import React, { useEffect } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../../theme';
import { useHomeState, useAppDispatch } from '../../shared/hooks';
import { fetchHomeItems, setSelectedItem } from './homeSlice';
import { Button, Card } from '../../shared/components';
import { RootStackParamList } from '../../types';
import { styles } from './styles';
import { config, log } from '../../config/env';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { theme } = useTheme();
  const { items, loading, error } = useHomeState();
  const dispatch = useAppDispatch();

  useEffect(() => {
    log.info('HomeScreen mounted', {
      apiBaseUrl: config.api.baseUrl,
      environment: config.env,
    });
    dispatch(fetchHomeItems());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchHomeItems());
  };

  const handleItemPress = (item: any) => {
    dispatch(setSelectedItem(item));
    navigation.navigate('Detail', { id: item.id, title: item.title });
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() => handleItemPress(item)}
      style={styles.itemContainer}
      activeOpacity={0.7}
    >
      <Card shadow="small" borderRadius="medium">
        <View style={styles.itemContent}>
          <Text style={[styles.itemTitle, { color: theme.colors.text }]}>
            {item.title}
          </Text>
          <Text style={[styles.itemDescription, { color: theme.colors.textSecondary }]}>
            {item.description}
          </Text>
          <Text style={[styles.itemDate, { color: theme.colors.textTertiary }]}>
            {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={[styles.emptyStateText, { color: theme.colors.textSecondary }]}>
        No items found
      </Text>
      <View style={styles.buttonContainer}>
        <Button title="Refresh" onPress={handleRefresh} variant="outline" size="medium" />
        <Button
          title="Ver Componentes"
          onPress={() => navigation.navigate('ComponentsShowcase')}
          variant="primary"
          size="medium"
        />
      </View>
    </View>
  );

  const renderErrorState = () => (
    <View style={styles.errorState}>
      <Text style={[styles.errorText, { color: theme.colors.error }]}>
        {error}
      </Text>
      <Button
        title="Try Again"
        onPress={handleRefresh}
        variant="primary"
        size="medium"
      />
    </View>
  );

  if (loading && items.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
          />
        }
        ListEmptyComponent={error ? renderErrorState : renderEmptyState}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default HomeScreen;
