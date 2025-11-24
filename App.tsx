import { StyleSheet, Text, View, ScrollView } from "react-native";
import React from "react";

const App = () => {
  const products = [
  { id: 1, name: "ตูดฟีล์ม", price: 10 },
  { id: 2, name : "ตูดกาย", price: 100 },
  { id: 3, name: "ตูดโม", price: 100 },
  { id: 4, name: "ตูดไอซ์", price: 100 },
  { id: 5, name: "ตูดก้อง", price: 50 },
  { id: 6, name : "ตูดมิ้น", price: 90 },
  { id: 7, name: "ตูดภูมิ", price: 50 },
  { id: 8, name: "ตูดมี่", price: 5 },
  { id: 9, name: "ตูดมิ๊ก", price: 60 },
  { id: 10, name: "ตูดเอฟ", price: 100 },
  { id: 11, name: "ตูดพี", price: 80 },
  { id: 12, name: "ตูดพี่ไบร์ท", price: 75 },
  { id: 13, name: "ตูดพี่มาร์คสุดหล่อ", price: 1000000 },
  { id: 14, name: "ตูดพี่บัง", price: 50 },
  { id: 15, name: "ตูดพี่โอ๊ต", price: 50 },
  { id: 16, name: "ตูดริน", price: 50 },
  { id: 17, name: "ตูดวา", price: 50 },
  { id: 18, name: "ตูดบูม", price: 50 } ,
  { id: 19, name: "ตูดจัง", price: 50 },
  { id: 20, name: "สุ่มตูด", price: 100 },
  ]

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.topic}>แนะนำตูดชายแท้</Text>
        <Text style={styles.discription} >( 20 รายการ และราคาโดยประมาณ )</Text>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        {products.map((p) => (
          <View style={styles.card} key={p.id}>
            <Text style={styles.index}># {p.id}</Text>
            <Text style={styles.title}>{p.name}</Text>
            <Text style={styles.price}>{p.price} บัทททท</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export default App;

const styles = StyleSheet.create({
  container : {
    flex : 1,
  },
  header : {
    backgroundColor : "#000000ff",
    color: '#fff'
  },
  topic : {
    color: '#fff',
    textAlign : "center",
    paddingTop : 10,
    fontSize: 36,
  },
  discription : {
    color: '#fff',
    textAlign : "center",
    paddingBottom : 10,
    fontSize: 24,
  },
  index : {
    fontSize: 24,
  },
  title : {
    fontSize: 24,
  },
  price : {
    fontSize: 24,
    color: '#088220ff'
  },
  body :{
    paddingTop : 15,
    flexDirection : "row",
    flexWrap : "wrap",
    justifyContent : "center",
    gap : 15,
    backgroundColor : "#beefffff"

  },
  card : {
    backgroundColor : '#9d87ffff',
    borderRadius : 24,
    padding : 32,
    alignItems : "center",
    shadowColor : "#000",
    shadowOffset : {width: 0, height: 2},
    shadowOpacity : 0.1,
    shadowRadius : 24,
    elevation : 8,
    width : "100%",
    maxWidth : 400,
  },
  name: {
    fontSize: 36,
    fontWeight: '700',
    color: '#1d1d1f',
    marginBottom: 4,
  },

})