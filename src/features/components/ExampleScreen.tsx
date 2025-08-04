import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useTheme } from '../../theme';
import { Button } from '../../shared/components';
import { useGet, usePost } from '../../shared/hooks';
import { authService } from '../../shared/services/auth';

export const ExampleScreen: React.FC = () => {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const { data: userData, loading: userLoading, error: userError, execute: fetchUser } = useGet('/user/profile');
  const { execute: createPost, loading: postLoading } = usePost('/posts');

  const handlePrimaryButtonPress = () => {
    Alert.alert('Primary Button', '¡Botón primario presionado!');
  };

  const handleSecondaryButtonPress = () => {
    Alert.alert('Secondary Button', '¡Botón secundario presionado!');
  };

  const handleDefaultButtonPress = () => {
    Alert.alert('Default Button', '¡Botón por defecto presionado!');
  };

  const handleFetchUser = async () => {
    await fetchUser();
  };

  const handleCreatePost = async () => {
    const postData = {
      title: 'Nuevo post',
      content: 'Contenido del post',
    };
    
    const result = await createPost(postData);
    if (result) {
      Alert.alert('Éxito', 'Post creado correctamente');
    }
  };

  const handleLogin = async () => {
    setLoading(true);
    try {
      await authService.login({
        email: 'test@example.com',
        password: 'password123',
      });
      Alert.alert('Éxito', 'Login exitoso');
    } catch (error) {
      Alert.alert('Error', 'Error en el login');
    } finally {
      setLoading(false);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: theme.spacing.lg,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
      fontSize: 24,
      fontWeight: '700',
      lineHeight: 32,
      letterSpacing: 0.15,
      color: theme.colors.primary,
      marginBottom: theme.spacing.md,
    },
    buttonContainer: {
      marginBottom: theme.spacing.md,
    },
    buttonRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.md,
    },
    statusText: {
      ...theme.textStyles.bodyMedium,
      color: theme.colors.textSecondary,
      marginTop: theme.spacing.sm,
    },
    errorText: {
      ...theme.textStyles.bodyMedium,
      color: theme.colors.error,
      marginTop: theme.spacing.sm,
    },
  });

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>Componentes de Botones</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Botones Primarios</Text>
        
        <View style={styles.buttonContainer}>
          <Button
            title="Botón Primario"
            onPress={handlePrimaryButtonPress}
            variant="primary"
            size="medium"
          />
        </View>

        <View style={styles.buttonRow}>
          <Button
            title="Pequeño"
            onPress={handlePrimaryButtonPress}
            variant="primary"
            size="small"
          />
          <Button
            title="Grande"
            onPress={handlePrimaryButtonPress}
            variant="primary"
            size="large"
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Cargando..."
            onPress={handlePrimaryButtonPress}
            variant="primary"
            loading={true}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Deshabilitado"
            onPress={handlePrimaryButtonPress}
            variant="primary"
            disabled={true}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Botones Secundarios</Text>
        
        <View style={styles.buttonContainer}>
          <Button
            title="Botón Secundario"
            onPress={handleSecondaryButtonPress}
            variant="secondary"
            size="medium"
          />
        </View>

        <View style={styles.buttonRow}>
          <Button
            title="Pequeño"
            onPress={handleSecondaryButtonPress}
            variant="secondary"
            size="small"
          />
          <Button
            title="Grande"
            onPress={handleSecondaryButtonPress}
            variant="secondary"
            size="large"
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Cargando..."
            onPress={handleSecondaryButtonPress}
            variant="secondary"
            loading={true}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Botones por Defecto</Text>
        
        <View style={styles.buttonContainer}>
          <Button
            title="Botón por Defecto"
            onPress={handleDefaultButtonPress}
            variant="default"
            size="medium"
          />
        </View>

        <View style={styles.buttonRow}>
          <Button
            title="Pequeño"
            onPress={handleDefaultButtonPress}
            variant="default"
            size="small"
          />
          <Button
            title="Grande"
            onPress={handleDefaultButtonPress}
            variant="default"
            size="large"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Botones con Iconos</Text>
        
        <View style={styles.buttonRow}>
          <Button
            icon={<Text>❤️</Text>}
            onPress={handlePrimaryButtonPress}
            variant="primary"
            size="medium"
          />
          <Button
            icon={<Text>⭐</Text>}
            onPress={handleSecondaryButtonPress}
            variant="secondary"
            size="medium"
          />
          <Button
            icon={<Text>📝</Text>}
            onPress={handleDefaultButtonPress}
            variant="outline"
            size="medium"
          />
          <Button
            icon={<Text>🔍</Text>}
            onPress={handlePrimaryButtonPress}
            variant="ghost"
            size="medium"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ejemplos de API</Text>
        
        <View style={styles.buttonContainer}>
          <Button
            title="Obtener Usuario"
            onPress={handleFetchUser}
            variant="primary"
            loading={userLoading}
          />
          {userData && (
            <Text style={styles.statusText}>
              Usuario cargado: {JSON.stringify(userData)}
            </Text>
          )}
          {userError && (
            <Text style={styles.errorText}>
              Error: {userError.message}
            </Text>
          )}
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Crear Post"
            onPress={handleCreatePost}
            variant="secondary"
            loading={postLoading}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Login de Prueba"
            onPress={handleLogin}
            variant="default"
            loading={loading}
          />
        </View>
      </View>
    </ScrollView>
  );
}; 