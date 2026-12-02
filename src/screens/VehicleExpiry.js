
import React, { Component } from 'react';
import { TouchableOpacity, Dimensions, Text, View, Image, StatusBar, Animated, Linking } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Container, Spinner, Header, Left, Button, Icon, Body, Right, Content, Item, Input } from '../compat/native-base';

import api from './Api';
import Statusbar from './StatusBar'

export default class VehicleExpiry extends Component {
  // #1055A9
  static navigationOptions = {
    header: null,

  };

  constructor() {
    super()
    this.state = { isLoading: false,expires: [],expires_copy: [] }
  }


  componentWillMount() {
    AsyncStorage.getItem('user').then((val) => {
      var value = JSON.parse(val)
      this.setState({
        user_id: value.details.id
      })
      // alert(this.state.user_id)
    })
    this.getExpire()
  }


  render() {
    let { isLoading,expires } = this.state
    if(expires==undefined) expires = []
    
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

          <Text style={{ textAlign: 'center', color: '#fff', alignSelf: 'center' }}>DEVICE EXPIRY</Text>
        </Body>
        <Right style={{ flex: 1 }}>

        </Right>

      </Header>
      {isLoading && <Spinner />}

      <Content>
      <Item>
                    <Icon name="ios-search" />
                    <Input placeholder="Search"
                        
                        autoFocus={true}
                        onChangeText={text => this.SearchFilterFunction(text)}
                        onClear={text => this.SearchFilterFunction('')}
                        value={this.state.search}
                    />

                </Item>

        {!isLoading && this.printExpiries(expires)}
      </Content>

    </Container>

  }

  SearchFilterFunction(text) {
    //passing the inserted text in textinput
    const newData = this.state.expires_copy.filter(function (item) {
        //applying filter for the inserted text in search bar
        const itemData = item.username ? item.username.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
    });
    this.setState({
      expires: newData,
        search: text,
    });
    // alert(JSON.stringify(this.state.titles))
}

  getExpire = async () => {
    this.setState({ isLoading: true })
    let params = "?tab=get_expire"
    try {

      let resp = await api.get(params)
      if (resp.status == 1) {
        // alert(JSON.stringify(resp))
        this.setState({
          isLoading: false,
          expires: resp.data,
          expires_copy:resp.data
        })

      } else {
        alert(resp.msg)
      }

    } catch (error) {
      alert(error)
    }
  }

  printExpiries(items) {
    if (items.length < 1) return <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 50 }}>
      <Text style={{ fontSize: 17 }}>No Data Found</Text>
    </View>
    return items.map((item) => {
      return <View>
        <View style={{ padding: 10, flexDirection: 'row' }} >
          <View style={{ width: "85%" }}>
            <Text>  <Text style={{ fontWeight: 'bold' }}>Customer: </Text> {item.username}</Text>
            <Text>  <Text style={{ fontWeight: 'bold' }}>Expires On: </Text> {item.expires_on}</Text>
            <Text>  <Text style={{ fontWeight: 'bold' }}>Vehicle: </Text> {item.vehicle}</Text>
            <Text>  <Text style={{ fontWeight: 'bold' }}>Contact Number: </Text> {item.contact_number}</Text>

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
        <Item />
      </View>
    })
  }



}

