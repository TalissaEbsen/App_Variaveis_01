import React from 'react';
import { Text, View } from 'react-native';

function App() {
  const TITULO = "Variaveis em REACT NATIVE";
  const PARAGRAFO = "Variveis são espaços de memória do computador destinados a \
  dados que são manipulados e alterados durante a execução de um \
  algoritmo. \nLogo, para que o resultado seja po esperado, é preciso \
  considerar o tipo de dados que será armazenado e também definir o \
  nome das variaveis. ";
    const RODAPÉ1 =  "Reivisson, Talissa e Willy";
    const RODAPÉ2 = "2026";
    return (
   <View style={{ backgroundColor: 'powderblue', flex: 1,
     paddingVertical: 30, paddingHorizontal: 20
     }}>
      <View style={{ flexDirection: 'column', height: '20%', width: '100%',
           backgroundColor: 'skyblue', justifyContent: 'center'}}>
        <Text style={{ fontSize: 26, fontFamily: 'Times', textAlign: 'center' }}>
            {TITULO}</Text>
        </View>
      <View style={{ height: '70%',marginTop: '10px', backgroundColor: 'skyblue',
           padding: '10%' }}>
        <Text style={{ fontSize: 20, textAlign: 'justify' }}>{PARAGRAFO}</Text>
         </View>
      <View style={{ height: '10%', backgroundColor: 'skyblue', flexDirection: 'row',
          justifyContent: 'space-around', alignItems: 'center'}}>
        <Text style={{ fontSize: 25, fontWeight: 'bold', color: 'red' }}>{RODAPÉ1}</Text>
        <Text style={{ fontSize: 30, fontStyle: 'italic' }}>{RODAPÉ2}</Text>
 </View>
 </View>
    );
}

export default App;