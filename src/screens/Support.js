import React, { Component } from 'react';
import { TouchableOpacity, Image, TextInput, KeyboardAvoidingView, Alert } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Container, Header, Left, Body, Right, Button, Icon, Title, Content, View, Text } from '../compat/native-base';
import { Notifications, Permissions, Dialog } from '../compat/legacy-shims';
import api from './Api'
import Statusbar from './StatusBar'
export default class Support extends Component {
  constructor() {
    super()
    this.state = {
      user_id: '',
      logoutDialog: false

    }
  }
  componentWillMount() {

    AsyncStorage.getItem('user').then((val) => {
      var value = JSON.parse(val)
      this.setState({
        user_id: value.details.id
      })
      // alert(this.state.user_id)
    })
    this.registerForPushNotificationsAsync(this)
  }


  componentDidMount() {
    Notifications.addListener(notification => {
      // alert(JSON.stringify(notification))
      // if (notification.origin == "selected") {
      // this.props.navigation.navigate('SupportCenter')

      // }

    });


  }


  async  registerForPushNotificationsAsync(ref ) {
    const { status: existingStatus } = await Permissions.getAsync(
      Permissions.NOTIFICATIONS
    );
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Permissions.askAsync(Permissions.NOTIFICATIONS);
      finalStatus = status;
    }
    // Stop here if the user did not grant permissions
    if (finalStatus !== 'granted') {
      return;
    }
    // Get the token that uniquely identifies this device
    let token = await Notifications.getExpoPushTokenAsync();
    this.sendNotification(this, token)
    // console.log('Newtoken : ' + token);
    AsyncStorage.setItem("usrToken", token)
    Notifications.createChannelAndroidAsync('general_notii', {
      name: 'notice',
      sound: true,
      priority: 'max',
      vibrate: [0, 250, 250, 250],
    });
  }
  async sendNotification(ref, token) {
    var user_id = ref.state.user_id
    let Params = "?tab=update_device_id&device_id=" + token + "&user_id=" + user_id
    try {

      let resp = await api.get(Params)
      if (resp.status == 1) {


          
      } else {
        alert(resp.msg)
      }

    } catch (error) {
      alert(error)
    }
  }








  render() {
    return (
      <Container>
         <Statusbar    />

    
        <Header>
          <Left style={{ flex: 1 }}>
            <Button transparent
              onPress={() => {
                Alert.alert(
                  'LOGOUT',
                  'Do you want to logout',
                  [
                    
                    {
                      text: 'Cancel',
                      onPress: () => console.log('Cancel Pressed'),
                      style: 'cancel',
                    },
                    {
                      text: 'confirm', onPress: () => {
                        AsyncStorage.setItem('user', '')
                        this.props.navigation.replace('Login')
                      }
                    },
                  ],
                  { cancelable: false },
                );
                

              }}
            >
              <Icon type={'Ionicons'} name='log-out' />
            </Button>
          </Left>
          <Body>

            <Text style={{ textAlign: 'center', color: '#fff', alignSelf: 'center' }}>SUPPORT</Text>
          </Body>
          <Right style={{ flex: 1 }}>

          </Right>

        </Header>
        <Content>
            <View style={{flex:1,justifyContent:'center',width:'80%',alignSelf:'center',marginTop:50}}>
                <Button block
                onPress={() => {
                    this.props.navigation.navigate('SupportCenter')
                  }}
                style={{}}>
                    <Text> SUPPORT CENTER</Text>

                </Button>
                <Button block 
                onPress={() => {
                    this.props.navigation.navigate('Vehicle')
                  }}
                style={{marginTop:50}}>
                    <Text>TRACK VEHICLE</Text>

                </Button>


                <Button block 
                onPress={() => {
                    this.props.navigation.navigate('VehicleExpiry')
                  }}
                style={{marginTop:50}}>
                    <Text>VEHICLE EXPIRY</Text>

                </Button>
              

                <Button block 
                onPress={() => {
                    this.props.navigation.navigate('SupportTickets')
                  }}
                style={{marginTop:50}}>
                    <Text>SUPPORT TICKETS</Text>

                </Button>
              
          </View>
        </Content>
      </Container>
    );
  }
}