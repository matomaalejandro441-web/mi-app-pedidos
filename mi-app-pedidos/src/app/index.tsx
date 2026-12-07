
import React, { useState } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  useColorScheme
} from 'react-native';

import { ThemedView } from '../components/ThemedView';
import { ThemedText } from '../components/ThemedText';

export default function Index() {

  const [cantidad, setCantidad] = useState(1);
  const colorScheme = useColorScheme();

  const precio = 18000;
  const total = cantidad * precio;

  return (
    <ThemedView style={styles.container}>

      <ThemedText style={styles.titulo}>
        Mi App de Pedidos
      </ThemedText>

      <ThemedView
        style={[
          styles.card,
          {
            backgroundColor:
              colorScheme === 'dark' ? '#242424' : '#ffffff'
          }
        ]}
      >

        <ThemedText style={styles.nombreProducto}>
          Hamburguesa Clásica
        </ThemedText>

        <ThemedText style={styles.precio}>
          $18.000 COP
        </ThemedText>

        <ThemedText style={styles.descripcion}>
          Deliciosa hamburguesa con carne,
          queso, tomate y lechuga.
        </ThemedText>

        <View style={styles.controles}>

          <TouchableOpacity
            style={styles.boton}
            onPress={() =>
              setCantidad(Math.max(0, cantidad - 1))
            }
          >
            <ThemedText style={styles.textoBoton}>
              -
            </ThemedText>
          </TouchableOpacity>

          <ThemedText style={styles.cantidadTexto}>
            {cantidad}
          </ThemedText>

          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(cantidad + 1)}
          >
            <ThemedText style={styles.textoBoton}>
              +
            </ThemedText>
          </TouchableOpacity>

        </View>

        <View style={styles.resumenCard}>
          <ThemedText style={styles.resumenTitulo}>
            Resumen del Pedido
          </ThemedText>

          <ThemedText>
            Cantidad total: {cantidad}
          </ThemedText>

          <ThemedText style={styles.total}>
            Total a pagar: ${total.toLocaleString('es-CO')} COP
          </ThemedText>
        </View>

      </ThemedView>

    </ThemedView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  card: {
    padding: 25,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#888',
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
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: 20,
  },

  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },

  boton: {
    backgroundColor: '#2e7d32',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 5,
  },

  textoBoton: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  cantidadTexto: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  resumenCard: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    width: '100%',
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#2e7d32',
    gap: 8,
  },

  resumenTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  total: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2e7d32',
  },

});
