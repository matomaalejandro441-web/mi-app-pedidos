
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

  const [cantidadHamburguesa, setCantidadHamburguesa] = useState(1);
  const [cantidadPizza, setCantidadPizza] = useState(0);

  const colorScheme = useColorScheme();
  const oscuro = colorScheme === 'dark';

  const precioHamburguesa = 18000;
  const precioPizza = 22000;

  const totalHamburguesa = cantidadHamburguesa * precioHamburguesa;
  const totalPizza = cantidadPizza * precioPizza;

  const total = totalHamburguesa + totalPizza;

  const limpiarPedido = () => {
    setCantidadHamburguesa(0);
    setCantidadPizza(0);
  };

  return (
    <ThemedView style={styles.container}>

      <ScrollView contentContainerStyle={styles.contenido}>

        <ThemedText style={styles.titulo}>
          Mi App de Pedidos
        </ThemedText>

        <ThemedText style={styles.subtitulo}>
          ¡Disfruta de nuestros productos!
        </ThemedText>

        {/* PRODUCTO 1: HAMBURGUESA */}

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
              accessibilityRole="button"
              accessibilityLabel="Disminuir hamburguesas"
              onPress={() =>
                setCantidadHamburguesa(
                  Math.max(0, cantidadHamburguesa - 1)
                )
              }
            >
              <ThemedText style={styles.textoBoton}>
                -
              </ThemedText>
            </TouchableOpacity>

            <ThemedText style={styles.cantidadTexto}>
              {cantidadHamburguesa}
            </ThemedText>

            <TouchableOpacity
              style={styles.boton}
              accessibilityRole="button"
              accessibilityLabel="Aumentar hamburguesas"
              onPress={() =>
                setCantidadHamburguesa(cantidadHamburguesa + 1)
              }
            >
              <ThemedText style={styles.textoBoton}>
                +
              </ThemedText>
            </TouchableOpacity>

          </View>

        </View>

        {/* PRODUCTO 2: PIZZA */}

        <View style={[
          styles.card,
          { backgroundColor: oscuro ? '#242424' : '#ffffff' }
        ]}>

          <View style={styles.iconoProducto}>
            <ThemedText style={styles.emoji}>
              🍕
            </ThemedText>
          </View>

          <ThemedText style={styles.nombreProducto}>
            Pizza Personal
          </ThemedText>

          <ThemedText style={styles.precio}>
            $22.000 COP
          </ThemedText>

          <ThemedText style={styles.descripcion}>
            Deliciosa pizza con queso,
            tomate y pepperoni.
          </ThemedText>

          <View style={styles.controles}>

            <TouchableOpacity
              style={styles.boton}
              accessibilityRole="button"
              accessibilityLabel="Disminuir pizzas"
              onPress={() =>
                setCantidadPizza(Math.max(0, cantidadPizza - 1))
              }
            >
              <ThemedText style={styles.textoBoton}>
                -
              </ThemedText>
            </TouchableOpacity>

            <ThemedText style={styles.cantidadTexto}>
              {cantidadPizza}
            </ThemedText>

            <TouchableOpacity
              style={styles.boton}
              accessibilityRole="button"
              accessibilityLabel="Aumentar pizzas"
              onPress={() => setCantidadPizza(cantidadPizza + 1)}
            >
              <ThemedText style={styles.textoBoton}>
                +
              </ThemedText>
            </TouchableOpacity>

          </View>

        </View>

        {/* RESUMEN DEL PEDIDO */}

        <View style={[
          styles.resumenCard,
          { backgroundColor: oscuro ? '#242424' : '#ffffff' }
        ]}>

          <ThemedText style={styles.resumenTitulo}>
            Resumen del Pedido
          </ThemedText>

          <ThemedText>
            🍔 Hamburguesas: {cantidadHamburguesa}
          </ThemedText>

          <ThemedText>
            Subtotal: ${totalHamburguesa.toLocaleString('es-CO')} COP
          </ThemedText>

          <View style={styles.separador} />

          <ThemedText>
            🍕 Pizzas: {cantidadPizza}
          </ThemedText>

          <ThemedText>
            Subtotal: ${totalPizza.toLocaleString('es-CO')} COP
          </ThemedText>

          <View style={styles.separador} />

          <ThemedText style={styles.total}>
            TOTAL A PAGAR: ${total.toLocaleString('es-CO')} COP
          </ThemedText>

          <TouchableOpacity
            style={styles.botonLimpiar}
            accessibilityRole="button"
            accessibilityLabel="Limpiar todo el pedido"
            onPress={limpiarPedido}
          >
            <ThemedText style={styles.textoLimpiar}>
              Limpiar pedido
            </ThemedText>
          </TouchableOpacity>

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
    padding: 20,
    paddingBottom: 40,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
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
    marginBottom: 20,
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
    marginTop: 5,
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
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2e7d32',
  },

  botonLimpiar: {
    backgroundColor: '#c62828',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },

  textoLimpiar: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },

});
