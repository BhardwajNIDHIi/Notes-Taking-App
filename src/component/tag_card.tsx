import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
type prop = {
      bgcolor: string,
      text: string
} 
const Tag_card = ({bgcolor, text}: prop) => {
  return (
    <View style={[styles.card,{backgroundColor: `${bgcolor}`  }]}>
        <Text style={styles.cardText}>{text}</Text>
      </View>
  )
}

export default Tag_card

const styles = StyleSheet.create({
    card: {
    height: 85,
  borderRadius: 22,
  paddingHorizontal: 150,

  shadowColor: "#000",
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.12,
  shadowRadius: 6,
  elevation: 5,
  marginTop:10,

  },
  cardText: {
    fontSize: 18,
  fontWeight: "700",
  color: "#1A1A1A",
  }
})