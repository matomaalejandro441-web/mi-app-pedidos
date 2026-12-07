
import React, { useState } from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  useColorScheme,
  ScrollView
} from 'react-native';

import { ThemedView } from '../components/ThemedView';
import { ThemedText } from '../components/ThemedText';

export default function Index() {

  const [cantidad, setCantidad] = useState(1);
  const colorScheme = useColorScheme();

  const precio = 18000;
  const total = cantidad * precio;

  const oscuro = colorScheme === 'dark';

  return (
    <ThemedView style={styles.container}>

      <ScrollView contentContainerStyle={styles.contenido}>

        <ThemedText style={styles.titulo}>
          Mi App de Pedidos
        </ThemedText>

        <ThemedText style={styles.subtitulo}>
          ¡Disfruta de nuestras hamburguesas!
        </ThemedText>

        <View style={[
          styles.card,
          { backgroundColor: oscuro ? '#242424' : '#ffffff' }
        ]}>

          <View style={styles.iconoProducto}>
            <ThemedText style={styles.emoji}>
              🍔
            </ThemedText>
          </View>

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

            <TouchableOpacity
              style={styles.botonLimpiar}
              onPress={() => setCantidad(0)}
            >
              <ThemedText style={styles.textoLimpiar}>
                Limpiar pedido
              </ThemedText>
            </TouchableOpacity>

          </View>

        </View>

        <View style={[
          styles.resumenCard,
          { backgroundColor: oscuro ? '#242424' : '#ffffff' }
        ]}>

          <ThemedText style={styles.resumenTitulo}>
            Resumen del Pedido
          </ThemedText>

          <ThemedText>
            Producto: Hamburguesa Clásica
          </ThemedText>

          <ThemedText>
            Cantidad: {cantidad}
          </ThemedText>

          <View style={styles.separador} />

          <ThemedText style={styles.total}>
            Total a pagar: ${total.toLocaleString('es-CO')} COP
          </ThemedText>

        </View>

      </ScrollView>

    </ThemedView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  contenido: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },

  subtitulo: {
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 25,
  },

  card: {
    padding: 25,
    borderRadius: 15,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#888888',
    elevation: 3,
  },

  iconoProducto: {
    backgroundColor: '#e8f5e9',
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  emoji: {
    fontSize: 48,
  },

  nombreProducto: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  precio: {
    fontSize: 19,
    color: '#2e7d32',
    fontWeight: 'bold',
    marginBottom: 15,
  },

  descripcion: {
    fontSize: 15,
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: 25,
  },

  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },

  boton: {
    backgroundColor: '#2e7d32',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },

  textoBoton: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },

  cantidadTexto: {
    fontSize: 23,
    fontWeight: 'bold',
  },

  resumenCard: {
    marginTop: 22,
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#2e7d32',
    gap: 12,
  },

  resumenTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  separador: {
    height: 1,
    backgroundColor: '#888888',
    marginVertical: 5,
  },

  total: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e7d32',
  },

botonLimpiar: {
  backgroundColor: '#c62828',
  paddingHorizontal: 20,
  paddingVertical: 10,
  borderRadius: 8,
  marginTop: 20,
},

textoLimpiar: {
  color: '#ffffff',
  fontSize: 15,
  fontWeight: 'bold',
},

});

