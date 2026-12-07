
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Mi App de Pedidos
      </Text>

      <View style={styles.card}>

        <Text style={styles.nombreProducto}>
          Hamburguesa Clásica
        </Text>

        <Text style={styles.precio}>
          $18.000 COP
        </Text>

        <Text style={styles.descripcion}>
          Deliciosa hamburguesa con carne,
          queso, tomate y lechuga.
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#333',
  },

  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    elevation: 4,
  },

  nombreProducto: {
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  precio: {
    fontSize: 18,
    color: '#2e7d32',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  descripcion: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
  },
});
