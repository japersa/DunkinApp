import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  Switch,
  TextInput,
} from 'react-native';
import { useTheme } from '../../theme';
import { Button, Card } from '../../shared/components';
import { useGet, usePost } from '../../shared/hooks';
import { authService } from '../../shared/services/auth';

export const ComponentsShowcase: React.FC = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  const [textInputValue, setTextInputValue] = useState('');
  const [switchValue, setSwitchValue] = useState(false);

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
    try {
      await authService.login({
        email: 'test@example.com',
        password: 'password123',
      });
      Alert.alert('Éxito', 'Login exitoso');
    } catch (error) {
      Alert.alert('Error', 'Error en el login');
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollView: {
      padding: theme.spacing.lg,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
      ...theme.textStyles.headlineMedium,
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.borderLight,
      paddingBottom: theme.spacing.sm,
    },
    subsectionTitle: {
      ...theme.textStyles.titleLarge,
      color: theme.colors.text,
      marginBottom: theme.spacing.sm,
      marginTop: theme.spacing.md,
    },
    buttonContainer: {
      marginBottom: theme.spacing.md,
    },
    buttonRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.md,
    },
    cardContainer: {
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
    inputContainer: {
      marginBottom: theme.spacing.md,
    },
    input: {
      borderWidth: 1,
      borderColor: theme.colors.borderLight,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      color: theme.colors.textPrimary,
      backgroundColor: theme.colors.surface,
    },
    switchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.md,
    },
    themeToggleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.colors.surface,
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.lg,
      borderWidth: 1,
      borderColor: theme.colors.borderLight,
    },
    colorPalette: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: theme.spacing.md,
    },
    colorItem: {
      width: 60,
      height: 60,
      borderRadius: theme.borderRadius.md,
      margin: theme.spacing.xs,
      justifyContent: 'center',
      alignItems: 'center',
    },
    colorLabel: {
      ...theme.textStyles.labelSmall,
      color: theme.colors.textInverse,
      textAlign: 'center',
    },
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollView}>
      <Text style={styles.sectionTitle}>🎨 Componentes Showcase</Text>

      <View style={styles.section}>
        <Text style={styles.subsectionTitle}>Tema</Text>
        <View style={styles.themeToggleContainer}>
          <Text style={theme.textStyles.bodyMedium}>
            {isDark ? '🌙 Modo Oscuro' : '☀️ Modo Claro'}
          </Text>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: theme.colors.borderLight, true: theme.colors.primary }}
            thumbColor={isDark ? theme.colors.surface : theme.colors.primary}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.subsectionTitle}>Paleta de Colores</Text>
        <View style={styles.colorPalette}>
          <View style={[styles.colorItem, { backgroundColor: theme.colors.primary }]}>
            <Text style={styles.colorLabel}>Primary</Text>
          </View>
          <View style={[styles.colorItem, { backgroundColor: theme.colors.secondary }]}>
            <Text style={styles.colorLabel}>Secondary</Text>
          </View>
          <View style={[styles.colorItem, { backgroundColor: theme.colors.accent }]}>
            <Text style={styles.colorLabel}>Accent</Text>
          </View>
          <View style={[styles.colorItem, { backgroundColor: theme.colors.success }]}>
            <Text style={styles.colorLabel}>Success</Text>
          </View>
          <View style={[styles.colorItem, { backgroundColor: theme.colors.warning }]}>
            <Text style={styles.colorLabel}>Warning</Text>
          </View>
          <View style={[styles.colorItem, { backgroundColor: theme.colors.error }]}>
            <Text style={styles.colorLabel}>Error</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.subsectionTitle}>Tipografía</Text>
        <Card padding="medium" shadow="small">
          <Text style={theme.textStyles.displayLarge}>Display Large</Text>
          <Text style={theme.textStyles.displayMedium}>Display Medium</Text>
          <Text style={theme.textStyles.displaySmall}>Display Small</Text>
          <Text style={theme.textStyles.headlineLarge}>Headline Large</Text>
          <Text style={theme.textStyles.headlineMedium}>Headline Medium</Text>
          <Text style={theme.textStyles.headlineSmall}>Headline Small</Text>
          <Text style={theme.textStyles.titleLarge}>Title Large</Text>
          <Text style={theme.textStyles.titleMedium}>Title Medium</Text>
          <Text style={theme.textStyles.titleSmall}>Title Small</Text>
          <Text style={theme.textStyles.labelLarge}>Label Large</Text>
          <Text style={theme.textStyles.labelMedium}>Label Medium</Text>
          <Text style={theme.textStyles.labelSmall}>Label Small</Text>
          <Text style={theme.textStyles.bodyLarge}>Body Large</Text>
          <Text style={theme.textStyles.bodyMedium}>Body Medium</Text>
          <Text style={theme.textStyles.bodySmall}>Body Small</Text>
        </Card>
      </View>

      <View style={styles.section}>
        <Text style={styles.subsectionTitle}>Botones</Text>
        
        <Text style={theme.textStyles.labelMedium}>Botones Primarios</Text>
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

        <Text style={[theme.textStyles.labelMedium, { marginTop: theme.spacing.md }]}>
          Botones Secundarios
        </Text>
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

        <Text style={[theme.textStyles.labelMedium, { marginTop: theme.spacing.md }]}>
          Botones por Defecto
        </Text>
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

        <Text style={[theme.textStyles.labelMedium, { marginTop: theme.spacing.md }]}>
          Botones Outline
        </Text>
        <View style={styles.buttonContainer}>
          <Button
            title="Botón Outline"
            onPress={handleDefaultButtonPress}
            variant="outline"
            size="medium"
          />
        </View>

        <Text style={[theme.textStyles.labelMedium, { marginTop: theme.spacing.md }]}>
          Botones Ghost
        </Text>
        <View style={styles.buttonContainer}>
          <Button
            title="Botón Ghost"
            onPress={handleDefaultButtonPress}
            variant="ghost"
            size="medium"
          />
        </View>

        <Text style={[theme.textStyles.labelMedium, { marginTop: theme.spacing.md }]}>
          Botones con Iconos
        </Text>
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

        <Text style={[theme.textStyles.labelMedium, { marginTop: theme.spacing.md }]}>
          Botones con Icono y Texto
        </Text>
        <View style={styles.buttonContainer}>
          <Button
            title="Me gusta"
            icon={<Text>❤️</Text>}
            onPress={handlePrimaryButtonPress}
            variant="primary"
            size="medium"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.subsectionTitle}>Tarjetas</Text>
        
        <View style={styles.cardContainer}>
          <Text style={theme.textStyles.labelMedium}>Sin sombra</Text>
          <Card padding="medium" shadow="none">
            <Text style={theme.textStyles.bodyMedium}>
              Esta es una tarjeta sin sombra con padding medio.
            </Text>
          </Card>
        </View>

        <View style={styles.cardContainer}>
          <Text style={theme.textStyles.labelMedium}>Sombra pequeña</Text>
          <Card padding="large" shadow="small">
            <Text style={theme.textStyles.bodyMedium}>
              Esta es una tarjeta con sombra pequeña y padding grande.
            </Text>
          </Card>
        </View>

        <View style={styles.cardContainer}>
          <Text style={theme.textStyles.labelMedium}>Sombra grande</Text>
          <Card padding="small" shadow="large">
            <Text style={theme.textStyles.bodyMedium}>
              Esta es una tarjeta con sombra grande y padding pequeño.
            </Text>
          </Card>
        </View>

        <View style={styles.cardContainer}>
          <Text style={theme.textStyles.labelMedium}>Sin padding</Text>
          <Card padding="none" shadow="medium">
            <Text style={theme.textStyles.bodyMedium}>
              Esta es una tarjeta sin padding y sombra media.
            </Text>
          </Card>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.subsectionTitle}>Elementos de Formulario</Text>
        
        <View style={styles.inputContainer}>
          <Text style={theme.textStyles.labelMedium}>Input de Texto</Text>
          <TextInput
            style={styles.input}
            value={textInputValue}
            onChangeText={setTextInputValue}
            placeholder="Escribe algo aquí..."
            placeholderTextColor={theme.colors.textTertiary}
          />
        </View>

        <View style={styles.switchContainer}>
          <Text style={theme.textStyles.bodyMedium}>Switch</Text>
          <Switch
            value={switchValue}
            onValueChange={setSwitchValue}
            trackColor={{ false: theme.colors.borderLight, true: theme.colors.primary }}
            thumbColor={switchValue ? theme.colors.surface : theme.colors.primary}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.subsectionTitle}>Ejemplos de API</Text>
        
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
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.subsectionTitle}>Espaciado</Text>
        <Card padding="medium">
          <View style={{ marginBottom: theme.spacing.xs }}>
            <Text style={theme.textStyles.bodySmall}>Espaciado XS: {theme.spacing.xs}px</Text>
          </View>
          <View style={{ marginBottom: theme.spacing.sm }}>
            <Text style={theme.textStyles.bodySmall}>Espaciado SM: {theme.spacing.sm}px</Text>
          </View>
          <View style={{ marginBottom: theme.spacing.md }}>
            <Text style={theme.textStyles.bodySmall}>Espaciado MD: {theme.spacing.md}px</Text>
          </View>
          <View style={{ marginBottom: theme.spacing.lg }}>
            <Text style={theme.textStyles.bodySmall}>Espaciado LG: {theme.spacing.lg}px</Text>
          </View>
          <View style={{ marginBottom: theme.spacing.xl }}>
            <Text style={theme.textStyles.bodySmall}>Espaciado XL: {theme.spacing.xl}px</Text>
          </View>
        </Card>
      </View>

      <View style={styles.section}>
        <Text style={styles.subsectionTitle}>Border Radius</Text>
        <View style={[styles.colorPalette, { marginBottom: theme.spacing.none }]}>
          <View style={[
            styles.colorItem,
            { borderRadius: theme.borderRadius.none, backgroundColor: theme.colors.primary }
          ]}>
            <Text style={styles.colorLabel}>None</Text>
          </View>
          <View style={[
            styles.colorItem,
            { borderRadius: theme.borderRadius.sm, backgroundColor: theme.colors.secondary }
          ]}>
            <Text style={styles.colorLabel}>SM</Text>
          </View>
          <View style={[
            styles.colorItem,
            { borderRadius: theme.borderRadius.md, backgroundColor: theme.colors.accent }
          ]}>
            <Text style={styles.colorLabel}>MD</Text>
          </View>
          <View style={[
            styles.colorItem,
            { borderRadius: theme.borderRadius.lg, backgroundColor: theme.colors.success }
          ]}>
            <Text style={styles.colorLabel}>LG</Text>
          </View>
          <View style={[
            styles.colorItem,
            { borderRadius: theme.borderRadius.xl, backgroundColor: theme.colors.warning }
          ]}>
            <Text style={styles.colorLabel}>XL</Text>
          </View>
          <View style={[
            styles.colorItem,
            { borderRadius: theme.borderRadius.full, backgroundColor: theme.colors.error }
          ]}>
            <Text style={styles.colorLabel}>Full</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}; 