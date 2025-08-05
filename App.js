import React, { Component } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Image } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

class HomeScreen extends Component {
  render() {
    return (
      <View style={styles.container}>
        {/* Logo */}
        <Image
          source={require('./assets/logo.png')} 
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Marketplace Legal</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => this.props.navigation.navigate('Anunciar')}
        >
          <Text style={styles.buttonText}>Anunciar Produto</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

class AnunciarScreen extends Component {
  state = {
    nome: '',
    preco: '',
    foto: '',
  };

  handleAnunciar = () => {
    const { nome, preco, foto } = this.state;

    fetch('http://10.187.177.80/sisteminha/adicionarProduto.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        nome: nome,
        preco: parseFloat(preco),
        foto: foto,
      }),
    })
      .then(response => response.json())
      .then(data => {
        if (data.mensagem) {
          alert(data.mensagem);
          this.props.navigation.goBack();
        } else if (data.erro) {
          alert("Erro: " + data.erro);
        } else {
          alert("Resposta inesperada do servidor");
        }
      })
      .catch(error => {
        alert("Erro ao anunciar produto: " + error.message);
      });
  };

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Novo Produto</Text>

        <TextInput
          style={styles.input}
          placeholder="Nome do produto"
          placeholderTextColor="#ccc"
          onChangeText={text => this.setState({ nome: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Preço (ex: 19.99)"
          placeholderTextColor="#ccc"
          keyboardType="decimal-pad"
          onChangeText={text => this.setState({ preco: text })}
        />

        <TextInput
          style={styles.input}
          placeholder="Caminho da imagem (ex: images/abc.png)"
          placeholderTextColor="#ccc"
          onChangeText={text => this.setState({ foto: text })}
        />

        <TouchableOpacity style={styles.button} onPress={this.handleAnunciar}>
          <Text style={styles.buttonText}>Anunciar</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const Stack = createStackNavigator();

class App extends Component {
  render() {
    return (
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Anunciar" component={AnunciarScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5d63d7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 20,
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    color: 'white',
    marginBottom: 40,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#2e3396',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    color: 'white',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#404dc3',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
});

export default App;
