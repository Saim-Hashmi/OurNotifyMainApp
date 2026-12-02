import React, { Component } from 'react';
import { View } from '../compat/native-base';
import { Platform } from 'react-native';
import Constants from 'expo-constants';



export default class StatusBar extends Component {

  render() {
    let isIos = Platform.OS === 'ios'
    if (isIos) return <View />
    else {
      return  <View style={{
          backgroundColor: "#349bdb",
          height: Constants.statusBarHeight,
        }} />
      
    }

  }
}