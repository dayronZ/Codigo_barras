import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

interface Product {
  nombre: string;
  marca: string;
  proveedor: string;
  precioCompra: string;
  precioVenta: string;
  fechaCompra: Date;
  fechaCaducidad: Date;
  codigoBarras: string;
  cantidadStock: number;
}

export default function App() {
  const [product, setProduct] = useState<Product>({
    nombre: '',
    marca: '',
    proveedor: '',
    precioCompra: '',
    precioVenta: '',
    fechaCompra: new Date(),
    fechaCaducidad: new Date(),
    codigoBarras: '',
    cantidadStock: 0
  });
  const [showFechaCompraPicker, setShowFechaCompraPicker] = useState(false);
  const [showFechaCaducidadPicker, setShowFechaCaducidadPicker] = useState(false);

  const formatearFecha = (date) => {
    return date.toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const onChangeFechaCompra = (event, selectedDate) => {
    setShowFechaCompraPicker(Platform.OS === 'ios');
    if (selectedDate) {
      setProduct(value => ({ ...value, fechaCompra: selectedDate }) );
    }
  };

  const onChangeFechaCaducidad = (event, selectedDate) => {
    setShowFechaCaducidadPicker(Platform.OS === 'ios');
    if (selectedDate) {
      setProduct(value => ({ ...value, fechaCaducidad: selectedDate }) );
    }
  };

  return (
    <ScrollView style={styles.content}>
      <View style={styles.form}>
        <Text style={styles.label}>Nombre del Producto:</Text>
        <TextInput
          style={styles.input}
          value={product.nombre}
          onChangeText={(value) => setProduct(prev => ({ ...prev, nombre: value }))}
          placeholder="Ej: Leche Lala"
          placeholderTextColor="#9ca3af"
        />
        <Text style={styles.label}>Marca:</Text>
        <TextInput
          style={styles.input}
          value={product.marca}
          onChangeText={(text) => setProduct(prev => ({ ...prev, marca: text }))}
          placeholder="Ej: Lala"
          placeholderTextColor="#9ca3af"
        />
        <Text style={styles.label}>Nombre del Proveedor:</Text>
        <TextInput
          style={styles.input}
          value={product.proveedor}
          onChangeText={(value) => setProduct(prev => ({ ...prev, proveedor: value }))}
          placeholder="Ej: Distribuidora Lala"
          placeholderTextColor="#9ca3af"
        />
        <View style={styles.row} >
          <View style={styles.halfWidth}>
            <Text style={styles.label}>Precio de Compra:</Text>
            <TextInput
              style={styles.input}
              value={product.precioCompra}
              onChangeText={(value) => setProduct(prev => ({ ...prev, precioCompra: value }))}
              placeholder="0.00"
              placeholderTextColor="#9ca3af"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.halfWidth}>
            <Text style={styles.label}>Precio de Venta:</Text>
            <TextInput
              style={styles.input}
              value={product.precioVenta}
              onChangeText={(value) => setProduct(prev => ({ ...prev, precioVenta: value }))}
              placeholder="0.00"
              placeholderTextColor="#9ca3af"
              keyboardType="numeric"
            />
          </View>
        </View>

        <Text style={styles.label}>Fecha de Compra:</Text>
        <TouchableOpacity
          onPress={() => setShowFechaCompraPicker(true)}
          style={styles.input}
        >
          <Text>{formatearFecha(product.fechaCompra)}</Text>
        </TouchableOpacity>

        {showFechaCompraPicker && (
          <DateTimePicker 
            value={product.fechaCompra}
            mode='date'
            display='default'
            onChange={onChangeFechaCompra}
          />
        )}
        {/*<TextInput
          style={styles.input}
          value={product.fechaCompra}
          onChangeText={(value) => setProduct(prev => ({ ...prev, fechaCompra: value }))}
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#9ca3af"
        />*/}

        <Text style={styles.label}>Fecha de Caducidad:</Text>
        <TouchableOpacity
          onPress={() => setShowFechaCaducidadPicker(true)}
          style={styles.input}
        >
          <Text>{formatearFecha(product.fechaCaducidad)}</Text>
        </TouchableOpacity>

        {showFechaCaducidadPicker && (
          <DateTimePicker 
            value={product.fechaCaducidad}
            mode='date'
            display='default'
            onChange={onChangeFechaCaducidad}
            minimumDate={product.fechaCompra}
          />
        )}
        {/*<TextInput
          style={styles.input}
          value={product.fechaCaducidad}
          onChangeText={(value) => setProduct(prev => ({ ...prev, fechaCaducidad: value }))}
          placeholder="YYYY-MM-DD"
          placeholderTextColor="#9ca3af"
        />*/}

        <Text style={styles.label}>Código de Barras:</Text>
        <View style={styles.barcodeContainer}>
          <TextInput
            style={[styles.input, styles.barcodeInput]}
            value={product.codigoBarras}
            onChangeText={(value) => setProduct(prev => ({ ...prev, codigoBarras: value }))}
            placeholder="Escanea o ingresa manualmente"
            placeholderTextColor="#9ca3af"
          />
          <TouchableOpacity
            style={styles.cameraButton}
            onPress={() => {}}
          >
            <Text style={styles.cameraButtonText}>📷</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.label}>Cantidad en Stock</Text>
        <TextInput
          style={styles.input}
          value={product.cantidadStock.toString()}
          onChangeText={(value) => setProduct(prev => ({ 
            ...prev, 
            cantidadStock: parseInt(value) || 0 
          }))}
          placeholder="0"
          placeholderTextColor="#9ca3af"
          keyboardType="numeric"
        />
        <TouchableOpacity
          style={styles.registerButton}
          onPress={() => {}}
        >
          <Text style={styles.registerButtonText}>Registrar Producto</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  form: {
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 4,
    marginTop: 12,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1f2937',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfWidth: {
    flex: 1,
  },
  barcodeContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  barcodeInput: {
    flex: 1,
  },
  cameraButton: {
    backgroundColor: 'black',
    borderRadius: 8,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 50,
  },
  cameraButtonText: {
    fontSize: 24,
  },
  registerButton: {
    backgroundColor: 'black',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 32,
  },
  registerButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
