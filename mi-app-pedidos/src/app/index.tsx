
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

export default function Index() {

  const [cantidad, setCantidad] = useState(1);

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

        <View style={styles.controles}>

          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(
              Math.max(0, cantidad - 1)
            )}
          >
            <Text style={styles.textoBoton}>-</Text>
          </TouchableOpacity>

          <Text style={styles.cantidadTexto}>
            {cantidad}
          </Text>

          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(cantidad + 1)}
          >
            <Text style={styles.textoBoton}>+</Text>
          </TouchableOpacity>

        </View>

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
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  cantidadTexto: {
    fontSize: 22,
    fontWeight: 'bold',
  },

});
