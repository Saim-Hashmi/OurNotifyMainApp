
import React, { Component } from 'react';
import { TouchableOpacity, Dimensions, Text, View, Image, StatusBar, Animated, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
export default class HomeScreen extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,

  };
  
  componentDidMount(){
    AsyncStorage.getItem('user').then((val) => {
        var value = val ? JSON.parse(val) : null
        if(value!=null){
            this.props.navigation.replace("Support")
        }else {
            this.props.navigation.replace("Login")            
        }
    })
}

  
  render() {
    return<View style={{bottom:0,top:0,right:0,left:0,position:'absolute',justifyContent:'center',flex:1}}>
    <ActivityIndicator size="large" color="#0000ff" />
  </View> 

}
 
}

