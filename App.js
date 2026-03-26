import React from 'react';
import { View, Text, Image } from 'react-native';

function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 15 }}>

      <View style={{ backgroundColor: '#3F51B5', borderRadius: 20, padding: 20 }}>
        <Text style={{ color: 'white', fontSize: 16 }}>
          Explore novas tecnologias e descubra como elas transformam o nosso dia a dia.
        </Text>
      </View>

      <View style={{ flex: 1, backgroundColor: '#F5F5F5', borderRadius: 25, marginTop: 15, padding: 15 }}>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>Categories</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 }}>
          <Image source={require('./img/tec1.jpg')} style={{ width: 60, height: 60, borderRadius: 15 }} />
          <Image source={require('./img/tec2.jpg')} style={{ width: 60, height: 60, borderRadius: 15 }} />
          <Image source={require('./img/tec3.jpg')} style={{ width: 60, height: 60, borderRadius: 15 }} />
        </View>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>Technology</Text>

        <View style={{ marginBottom: 15 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image source={require('./img/imagem1.jpg')} style={{ width: 80, height: 50, borderRadius: 10 }} />
            <Text style={{ flex: 1, marginLeft: 10, fontSize: 12 }}>
              A computação em nuvem garante acesso rápido e seguro aos dados.
            </Text>
          </View>
          <View style={{ height: 10, backgroundColor: '#90A4AE', borderRadius: 10, marginTop: 5 }}>
            <View style={{ width: '70%', height: '100%', backgroundColor: 'gold', borderRadius: 10 }} />
          </View>
        </View>

        <View style={{ marginBottom: 15 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image source={require('./img/imagem2.jpg')} style={{ width: 80, height: 50, borderRadius: 10 }} />
            <Text style={{ flex: 1, marginLeft: 10, fontSize: 12 }}>
              Inteligência artificial está revolucionando a forma como vivemos e trabalhamos.
            </Text>
          </View>
          <View style={{ height: 10, backgroundColor: '#90A4AE', borderRadius: 10, marginTop: 5 }}>
            <View style={{ width: '40%', height: '100%', backgroundColor: 'orange', borderRadius: 10 }} />
          </View>
        </View>

        <View style={{ marginBottom: 15 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image source={require('./img/imagem3.jpg')} style={{ width: 80, height: 50, borderRadius: 10 }} />
            <Text style={{ flex: 1, marginLeft: 10, fontSize: 12 }}>
              O desenvolvimento mobile permite criar aplicativos modernos e acessíveis.
            </Text>
          </View>
          <View style={{ height: 10, backgroundColor: '#90A4AE', borderRadius: 10, marginTop: 5 }}>
            <View style={{ width: '85%', height: '100%', backgroundColor: '#3F51B5', borderRadius: 10 }} />
          </View>
        </View>

      </View>
    </View>
  );
}

export default App;