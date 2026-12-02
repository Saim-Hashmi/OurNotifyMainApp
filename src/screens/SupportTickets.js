
import React, { Component } from 'react';
import { TouchableOpacity, Dimensions, Text, View, Image, StatusBar, Alert, Linking } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Container, Spinner, Header, Left, Button, Icon, Body, Right, Content, Item } from '../compat/native-base';

import api from './Api';
import moment from 'moment';
import Statusbar from './StatusBar'


export default class VehicleExpiry extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,

  };

  constructor() {
    super()
    this.state = { isLoading: false }
  }


  componentWillMount() {
    AsyncStorage.getItem('user').then((val) => {
      var value = JSON.parse(val)
      this.setState({
        user_id: value.details.id
      })
      // alert(this.state.user_id)
    })
    this.getContact()
  }


  render() {
    let { isLoading,contacts } = this.state
    if(contacts==undefined) contacts = []
    
    return <Container>
         <Statusbar    />

      <Header>
        <Left style={{ flex: 1 }}>
          <Button transparent
            onPress={() => {
              // AsyncStorage.setItem('user', '')
              this.props.navigation.goBack()
            }}
          >
            <Icon name='arrow-back' />
          </Button>
        </Left>
        <Body>

          <Text style={{ textAlign: 'center', color: '#fff', alignSelf: 'center' }}>SUPPORT TICKETS</Text>
        </Body>
        <Right style={{ flex: 1 }}>

        </Right>

      </Header>
      {isLoading && <Spinner />}

      <Content>
        {!isLoading && this.printContacts(contacts)}
      </Content>

    </Container>

  }

  getContact = async () => {
    this.setState({ isLoading: true })
    let params = "?tab=get_contact"
    try {

      let resp = await api.get(params)
      if (resp.status == 1) {
        // alert(JSON.stringify(resp))
        this.setState({
          isLoading: false,
          contacts: resp.data
        })

      } else {
        alert(resp.msg)
      }

    } catch (error) {
      alert(error)
    }
  }

  updateContactStatus = async (id) => {
    this.setState({ isLoading: true })
    let params = "?tab=update_contact_status&status=1&id="+id
   
    try {

      let resp = await api.get(params)
      if (resp.status == 1) {
        // alert(JSON.stringify(resp))
       
        this.getContact()

      } else {
        alert(resp.msg)
      }

    } catch (error) {
      alert(error)
    }
  }

  printContacts(items) {
    if (items.length < 1) return <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 50 }}>
      <Text style={{ fontSize: 17 }}>No Data Found</Text>
    </View>
    return items.map((item) => {
      let type = ''
      if(item.type = '0'){
        type = 'From Login'
      }else  if(item.type = '1'){
        type = 'From App'
      }else  if(item.type = '2'){
        type = 'From Web'
      }
      return <TouchableOpacity onPress={()=>{


        Alert.alert(
          'Are you sure',
          'Are you sure want to resolve this issue!',
          [
            {
              text: 'Cancel',
              onPress: () => console.log('Cancel Pressed'),
              style: 'cancel',
            },
            {text: 'Yes', onPress: () => {this.updateContactStatus(item.id)}},
          ],
          {cancelable: false},
        );
      }}><View>
        <View style={{ padding: 10, flexDirection: 'row' }} >
          <View style={{ width: "85%" }}>
            <Text>  <Text style={{ fontWeight: 'bold' }}>Customer: </Text> {item.name}</Text>
           
            <Text>  <Text style={{ fontWeight: 'bold' }}>Subject: </Text> {item.subject}</Text>
            <Text>  <Text style={{ fontWeight: 'bold' }}>Message: </Text> {item.message}</Text>
            
            <Text>  <Text style={{ fontWeight: 'bold' }}>Contact Number: </Text> {item.phone}</Text>
            <Text>  <Text style={{ fontWeight: 'bold' }}>Ticket Type: </Text> {type}</Text>
            <Text>  <Text style={{ fontWeight: 'bold' }}>Expires On: </Text> { moment(moment(item.dated, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD-MMM-YYYY hh:mm a') }</Text>
         
          </View>

         
          <TouchableOpacity
            onPress={() => {
              Linking.openURL(`tel:${item.contact_number}`)
            }}
            style={{ width: "15%", alignItems: "center", justifyContent: 'center' }}>
            <View style={{ alignItems: "center", justifyContent: 'center' }}>
              <Icon style={{ color: '#2980b9' }} name='call' />
            </View>
          </TouchableOpacity>

        </View>
       <Text style={{ color:'#7f8c8d',alignSelf:'center',fontStyle:'italic',fontSize: 12}}>Click to resolve the ticket</Text> 
        <Item />
      </View>
      </TouchableOpacity>
    })
  }



}

