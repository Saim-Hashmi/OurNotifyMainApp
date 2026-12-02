import React, { Component } from 'react';
import { TouchableOpacity, Image, TextInput,ActivityIndicator } from 'react-native'
import { Container, Header, Left, Body, Right, Button, Icon, Title, Content, View, Label, Text, Item, Input } from '../compat/native-base';
import api from './Api'
import Statusbar from './StatusBar'

export default class Vehicle extends Component {
    constructor() {
        super()
        this.state = {
            Vehicle_no: '',
            query: '',
            vehicle_list: [],
            vehicle_list_copy: [],
            isloading: false

        }
    }
    componentWillMount() {
        //this.sendRequest(this,)
        this.getAll_Vehicle(this)
        this.setState({isloading : true})

    }
    SearchFilterFunction(text) {
        //passing the inserted text in textinput
        const newData = this.state.vehicle_list_copy.filter(function (item) {
            //applying filter for the inserted text in search bar
            const itemData = item ? item.toUpperCase() : ''.toUpperCase();
            const textData = text.toUpperCase();
            return itemData.indexOf(textData) > -1;
        });
        this.setState({
            vehicle_list: newData,
            search: text,
        });
        // alert(JSON.stringify(this.state.titles))
    }
    async getAll_Vehicle(ref) {
        let params = "?tab=get_all_vehicles"
        try {

            let resp = await api.get(params)
            if (resp.status == 1) {
                // alert(JSON.stringify(resp))
                ref.setState({
                    isloading: false,
                    vehicle_list: resp.data,
                    vehicle_list_copy: resp.data,
                })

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
                                this.props.navigation.goBack()
                            }}
                        >
                            <Icon name='arrow-back' />
                        </Button>
                    </Left>
                    <Body>
                        <Text style={{ textAlign: 'center', color: '#fff', alignSelf: 'center' }}>Selecte Vehicle</Text>

                    </Body>
                    <Right style={{ flex: 1 }}>

                    </Right>
                </Header>
                <Item>
                    <Icon name="ios-search" />
                    <Input placeholder="Search"
                        
                        autoFocus={true}
                        onChangeText={text => this.SearchFilterFunction(text)}
                        value={this.state.search}
                    />

                </Item>
                <Content>
                    <View style={{  justifyContent: 'center', width: '95%', alignSelf: 'center', marginTop: 15 }}>
                        <View>
                            <Label>Vehicle Numbers</Label>
                            {this.state.vehicle_list != null ? this.Show_All_Vehicle(this, this.state.vehicle_list) : <View />}
                        </View>
                    </View>
                </Content>
                {this.state.isloading && <View style={{ bottom: 0, top: 0, right: 0, left: 0, position: 'absolute', justifyContent: 'center', flex: 1 }}>
                        <ActivityIndicator size="large" color="#0000ff" />
                    </View>}

            </Container>

        );
    }


    Show_All_Vehicle(ref, list) {
        return list.map((item, i) => {


            return <View >
                <View style={{ padding: 10,borderWidth:2,marginBottom:10 }}>
                    {/* <Text>VEHICLE: </Text> */}
                    <TouchableOpacity
                    
                     onPress={() => {
                        this.props.navigation.navigate('SelectedVehicle',{
                            Vehicle_no:item
                        })
                    }}
                    >
                        <Text >VEHICLE No:{item} </Text>
                    </TouchableOpacity>


                </View>
            </View>
        })

    }

}