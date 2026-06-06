import { Text, View, StyleSheet } from "react-native";

import Tag_card from "../component/tag_card"
export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.mainheading}>All-In-Notes </Text>
      <Text style={styles.smallheading}>Start turning thought into action with smart, simple note taking experience</Text>




      <Tag_card
      bgcolor="#FFE08A"
      text = "nidhi"
      />
      <View style={styles.maincard}>
<View style={[styles.card,{backgroundColor:"#FFE08A"  }]}>
        <Text style={styles.cardText}>Work</Text>
      </View>

      

      <View style={[styles.card,{backgroundColor:"#FFB6E6"  }]}>
        <Text style={styles.cardText}>Clean-Up</Text>
      </View>
      <View style={[styles.card,{backgroundColor:"#AEEBFF"  }]}>
        <Text style={styles.cardText}>Meeting</Text>
      </View>

<View style={[styles.card,{backgroundColor:"#C8FFB0"  }]}>
        <Text style={styles.cardText}>Drink Coffee</Text>
      </View>

</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    
    alignItems: "center",
    justifyContent: "center",
    
  },
  mainheading:{
    fontWeight:'bold',
    alignItems: "center",
    justifyContent: "center",
    fontSize:40,
    marginTop:20
  },
  smallheading:{
    alignItems:'center',
    justifyContent:'center',
    textAlign:'center',

  },
  card: {
    height: 85,
  borderRadius: 22,
  paddingHorizontal: 150,

  flexDirection: "row",      // ⭐ important (text + dot side by side)
  justifyContent: "space-between",
  alignItems: "center",

   marginBottom: -20,
   paddingVertical:60,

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
   
  },
  maincard:{
    marginTop:190,
  }
});
