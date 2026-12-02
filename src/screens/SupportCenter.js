import React, { Component } from 'react';
import { TouchableOpacity, Keyboard, Image, Dimensions, TextInput, Alert, Linking, ActivityIndicator, ScrollView, RefreshControl, } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Container, Header, Left, Body, Right, Button, Icon, Title, Content, View, Text, Input, Spinner, Card, Item, Textarea, CardItem, } from '../compat/native-base';
import { Dialog, AutoHeightImage, Permissions, Notifications } from '../compat/legacy-shims';
import Constants from 'expo-constants'
import moment from 'moment'
import api from './Api'
const width = Dimensions.get('window').width;

export default class SupportCenter extends Component {
    constructor() {
        super()
        this.state = {
            pendding_arr: [],
            resolved_arr: [],
            unresolved_arr: [],
            pendding_arr_copy: [],
            resolved_arr_copy: [],
            unresolved_arr_copy: [],
            btn: false,
            user_id: '',
            pins: ',',

            isloading: false,
            refreshing: false,
            Msg: "",
            UnResolveDialog: false,
            ResolveDialog: false,
            itemid: '',
            takoverDialog: false,
            cname: '',
            issue: '',
            Vehicle_no: '',
            expiry: '',
            customPage: 0


        }
    }


    componentWillMount() {
        //this.sendRequest(this,)
        this.getPendingTickets(this)
        this.setState({ isloading: true })
        AsyncStorage.getItem('user').then((val) => {
            var value = JSON.parse(val)
            this.setState({
                user_id: value.details.id
            })
            // alert(user_id)
        })
    }

    componentDidMount() {
        // Notifications.addListener(notification => {
        //     // alert(JSON.stringify(notification))
        //     // if (notification.origin == "selected") {
        //     this.getTickets(this)

        //     // }

        // });


    }




    async getResolvedTickets(ref) {
        this.setState({ isloading: true })
        let Params = "?tab=get_resolved_tickets"
        try {

            let resp = await api.get(Params)
            if (resp.status == 1) {

                ref.setState({
                    isloading: false,
                    // pendding_arr: resp.data.pending,
                    resolved_arr: resp.data,
                    resolved_arr_copy: resp.data,

                    // unresolved_arr: resp.data.unresolved,
                    refreshing: false
                })

            } else {
                alert(resp.msg)
            }

        } catch (error) {
            alert(error)
        }
    }

    async getNotResolvedTickets(ref) {
        this.setState({ isloading: true })
        let Params = "?tab=get_notresolved_tickets"
        try {

            let resp = await api.get(Params)
            if (resp.status == 1) {

                ref.setState({
                    isloading: false,
                    // pendding_arr: resp.data.pending,
                    // resolved_arr: resp.data.resolved,
                    unresolved_arr: resp.data,
                    unresolved_arr_copy: resp.data,

                    refreshing: false
                })

            } else {
                alert(resp.msg)
            }

        } catch (error) {
            alert(error)
        }
    }

    async getPendingTickets(ref) {
        this.setState({ isloading: true })
        let Params = "?tab=get_pending_tickets"
        try {

            let resp = await api.get(Params)
            if (resp.status == 1) {

                ref.setState({
                    isloading: false,
                    pendding_arr: resp.data,
                    pendding_arr_copy: resp.data,
                    // resolved_arr: resp.data.resolved,
                    // unresolved_arr: resp.data.unresolved,
                    refreshing: false
                })

            } else {
                alert(resp.msg)
            }

        } catch (error) {
            alert(error)
        }
    }



    render() {
        let pin1 = ''
        let pin2 = ''
        let { pins } = this.state

        let arr = pins.split(',')
        if (arr.length > 1) {
            pin1 = arr[0];
            pin2 = arr[1];

        }
        let { customPage } = this.state
        return (
            <Container>

                <View style={{
                    backgroundColor: customPage == '0' ? '#FA9600' : customPage == '1' ? '#36B005' : customPage == '2' ? '#FF0000' : null,
                    height: Constants.statusBarHeight,
                }} />
                <Dialog
                    visible={this.state.ResolveDialog}
                    onTouchOutside={() => this.setState({ ResolveDialog: false })} >
                    <View>
                        <Text style={{ fontFamily: 'f_regular', fontSize: 20, color: '#c0392b' }}>Type Your Message</Text>
                        <Textarea
                            onChangeText={Msg => {

                                this.setState({ Msg })

                            }}

                            style={{
                                height: 150,
                                padding: 12, width: '100%', borderWidth: 1, justifyContent: 'center', alignItems: 'center'
                            }} />



                        <View flexDirection='row' style={{ alignSelf: 'flex-end', padding: 3, marginTop: 20 }}>
                            <Button transparent
                                style={{ alignItems: 'center', justifyContent: 'center', }}
                                onPress={() => {
                                    this.setState({ ResolveDialog: false })
                                }}>
                                <Text style={{ textAlign: 'center', color: '#d35400' }}>CANCEL</Text>
                            </Button>
                            <Button success
                                style={{ width: 100, alignItems: 'center', justifyContent: 'center', marginLeft: 10 }}
                                onPress={() => {
                                    Keyboard.dismiss()
                                    this.updateStatus(this, this.state.itemid, 1, this.state.Msg)
                                    this.setState({
                                        ResolveDialog: false,
                                        isloading: true,
                                    })
                                }}>
                                <Text style={{ textAlign: 'center', }}>SUBMIT</Text>
                            </Button>
                        </View>
                    </View>
                </Dialog>
                <Dialog
                    visible={this.state.UnResolveDialog}
                    onTouchOutside={() => this.setState({ UnResolveDialog: false })} >
                    <View>
                        <Text style={{ fontFamily: 'f_regular', fontSize: 20, color: '#c0392b' }}>Type Your Message</Text>
                        <Textarea
                            onChangeText={Msg => {

                                this.setState({ Msg })

                            }}

                            style={{
                                height: 150,
                                padding: 12, width: '100%', borderWidth: 1, justifyContent: 'center', alignItems: 'center'
                            }} />



                        <View flexDirection='row' style={{ alignSelf: 'flex-end', padding: 3, marginTop: 20 }}>
                            <Button info
                                style={{ width: 80, alignItems: 'center', justifyContent: 'center' }}
                                onPress={() => {

                                    this.setState({ UnResolveDialog: false })
                                }}>
                                <Text style={{ textAlign: 'center', }}>CANCEL</Text>
                            </Button>
                            <Button success
                                style={{ width: 100, alignItems: 'center', justifyContent: 'center', marginLeft: 10 }}
                                onPress={() => {
                                    Keyboard.dismiss()
                                    this.updateStatus(this, this.state.itemid, 2, this.state.Msg)

                                    this.setState({
                                        UnResolveDialog: false,
                                        isloading: true,

                                    })
                                }}>
                                <Text style={{ textAlign: 'center', }}>SUBMIT</Text>
                            </Button>
                        </View>
                    </View>
                </Dialog>
                <Dialog
                    visible={this.state.takoverDialog}
                    onTouchOutside={() => this.setState({ takoverDialog: false })} >
                    <View>

                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold', }}>COSTUMER: </Text>{this.state.cname} </Text>
                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>ISSUE: </Text>{this.state.issue} </Text>
                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>VEHICLE NO: </Text>{this.state.Vehicle_no} </Text>
                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>PIN 1: </Text>{pin1} <Text style={{ fontWeight: 'bold' }}>PIN 2: </Text> {pin2}</Text>


                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>CNIC: </Text>{this.state.nic}</Text>


                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>EXPIRY DATE: </Text>{moment(moment(this.state.expiry, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD-MMM-YYYY ')} </Text>
                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>EXPIRY TIME: </Text>{moment(moment(this.state.expiry, 'YYYY-MM-DD HH:mm:ss').toDate()).format('hh:mm a')} </Text>


                        <View flexDirection='row' style={{ alignSelf: 'flex-end', padding: 3, marginTop: 20 }}>
                            <Button transparent
                                style={{ alignItems: 'center', justifyContent: 'center' }}
                                onPress={() => {
                                    this.setState({ takoverDialog: false })
                                }}>
                                <Text style={{ textAlign: 'center', color: '#d35400' }}>CANCEL</Text>
                            </Button>
                            {/* <Button  success
                style={{ width: 100, alignItems: 'center',justifyContent:'center',marginLeft:10 }}
                onPress={() => {
                    Keyboard.dismiss()
                    
                  this.setState({ takoverDialog: false,
                    isloading: true,
                })
                }}>
                <Text style={{ textAlign: 'center',  }}>SUBMIT</Text>
              </Button> */}
                        </View>
                    </View>
                </Dialog>
                <Header style={{ backgroundColor: customPage == '0' ? '#FA9600' : customPage == '1' ? '#36B005' : customPage == '2' ? '#FF0000' : null }}>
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


                        <Image source={require('../imgs/ournotify_ovl.png')} style={{ width: 200, height: 200, alignSelf: 'center', resizeMode: 'center' }} />

                        {/* <Text style={{ textAlign: 'center', color: '#fff', alignSelf: 'center' }}>REPORTS</Text> */}
                    </Body>
                    <Right style={{ flex: 1 }}>

                    </Right>


                </Header>

                <View flexDirection='row' style={{ width: '100%' }}>
                    <Button style={{ flex: 0.33, backgroundColor: customPage == '0' ? '#FA9600' : customPage == '1' ? '#36B005' : customPage == '2' ? '#FF0000' : null }}
                        onPress={() => {
                            this.setState({ customPage: 0 })
                            this.getPendingTickets(this)
                        }}
                    >
                        <Text style={{ fontWeight: customPage == 0 ? 'bold' : undefined, color: customPage == 0 ? '#333' : "#fff" }}>Pending</Text>
                    </Button>
                    <Button style={{ flex: 0.34, backgroundColor: customPage == '0' ? '#FA9600' : customPage == '1' ? '#36B005' : customPage == '2' ? '#FF0000' : null }}
                        onPress={() => {
                            this.setState({ customPage: 1 })
                            this.getResolvedTickets(this)

                        }}
                    >
                        <Text style={{ fontWeight: customPage == 1 ? 'bold' : undefined, color: customPage == 1 ? '#333' : "#fff" }}>Resolved</Text>
                    </Button>
                    <Button style={{ flex: 0.33, backgroundColor: customPage == '0' ? '#FA9600' : customPage == '1' ? '#36B005' : customPage == '2' ? '#FF0000' : null }}
                        onPress={() => {
                            this.getNotResolvedTickets(this)
                            this.setState({ customPage: 2 })
                        }}
                    >
                        <Text style={{ fontWeight: customPage == 2 ? 'bold' : undefined, color: customPage == 2 ? '#333' : "#fff" }}>Un Resolved</Text>
                    </Button>
                </View>
                <View style={{ height: "80%" }}>
                    {customPage == 0 &&
                        <View >
                            <Item>
                                <Icon
                                    name='search'
                                ></Icon>
                                <Input
                                    style={{ height: 50, width: "100%", paddingLeft: 10, paddingRight: 10, }}
                                    onChangeText={(text) => {
                                        this.filterPendingFunction(text)
                                    }}
                                    placeholder='Search Here'
                                ></Input>
                            </Item>
                            <ScrollView
                                refreshControl={
                                    <RefreshControl
                                        refreshing={this.state.refreshing}
                                        onRefresh={this._onRefresh}
                                    />
                                }
                            >
                                <View style={{}}>
                                    {this.state.pendding_arr != null ? this.list_pendding(this, this.state.pendding_arr) : <View style={{ justifyContent: 'center', flex: 1 }}><Text style={{ textAlign: 'center', }}>RECORD NOT FOUND</Text></View>}
                                </View>
                            </ScrollView>

                        </View>
                    }

                    {customPage == 1 &&
                        <View >
                            <Item>
                                <Icon
                                    name='search'
                                ></Icon>
                                <Input
                                    style={{ height: 50, width: "100%", paddingLeft: 10, paddingRight: 10, }}
                                    onChangeText={(text) => {
                                        this.filterResolvedFunction(text)
                                    }}
                                    placeholder='Search Here'
                                ></Input>
                            </Item>
                            <ScrollView
                                refreshControl={
                                    <RefreshControl
                                        refreshing={this.state.refreshing}
                                        onRefresh={this._onRefresh}
                                    />
                                }
                            >
                                <View style={{}}>
                                    {this.state.resolved_arr != null ? this.list_Resolved(this, this.state.resolved_arr) : <View style={{ justifyContent: 'center', flex: 1 }}><Text style={{ textAlign: 'center', }}>RECORD NOT FOUND</Text></View>}
                                </View>
                            </ScrollView>
                        </View>
                    }


                    {customPage == 2 &&
                        <View >
                            <Item>
                                <Icon
                                    name='search'
                                ></Icon>
                                <Input
                                    style={{ height: 50, width: "100%", paddingLeft: 10, paddingRight: 10, }}
                                    onChangeText={(text) => {
                                        this.filterUnResolvedFunction(text)
                                    }}
                                    placeholder='Search Here'
                                ></Input>
                            </Item>
                            <ScrollView
                                refreshControl={
                                    <RefreshControl
                                        refreshing={this.state.refreshing}
                                        onRefresh={this._onRefresh}
                                    />
                                }
                            >
                                <View style={{}}>
                                    {this.state.unresolved_arr != null ? this.list_UnResolved(this, this.state.unresolved_arr) : <View style={{ justifyContent: 'center', flex: 1 }}><Text style={{ textAlign: 'center', }}>RECORD NOT FOUND</Text></View>}
                                </View>
                            </ScrollView>
                        </View>
                    }

                </View>

                {this.state.isloading && <View style={{ bottom: 0, top: 0, right: 0, left: 0, position: 'absolute', justifyContent: 'center', flex: 1 }}>
                    <ActivityIndicator size="large" color="#0000ff" />
                </View>}
            </Container>

        );
    }


    _onRefresh = () => {
        let customPage = this.state.customPage;
        if (customPage == 0) {
            this.getPendingTickets(this)
        } else if (customPage == 1) {
            this.getResolvedTickets(this)
        } else if (customPage == 2) {
            this.getNotResolvedTickets(this)
        }

        this.setState({ refreshing: true });

        // fetchData().then(() => {

        // });
    }
    list_pendding(ref, list) {
        return list.map((item, i) => {

            var is_id_match = ''
            var flag = 0
            var hide = false

            if (item.assigned == 0 || item.assigned == 1) {
                flag = 1;
                hide = false;
            } else if (ref.state.user_id == item.assigned) {
                flag = 2;
                hide = false;
            } else {
                hide = true;
            }
            return <View>
                <TouchableOpacity onPress={() => {
                    this.setState({


                        cname: item.customer,
                        issue: item.details,
                        Vehicle_no: item.vehicle,
                        expiry: item.expires,
                        nic: item.nic,
                        pins: item.pins,
                        takoverDialog: true,
                    })
                }}>
                    <Card style={{ width: '95%', alignSelf: 'center', borderRadius: 15, justifyContent: 'center', }}>


                        <View style={{
                            position: 'absolute', top: 0, right: 0, marginRight: 10, marginTop: 10
                        }}>
                            <Text style={{}}>{moment(moment(item.dated, 'YYYY-MM-DD HH:mm:ss').toDate()).format('hh:mm a')} </Text>

                            <Text style={{ fontSize: 12, textAlign: 'left', alignSelf: 'flex-end', marginTop: -2 }}>{moment(moment(item.dated, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD MMM')} </Text>
                        </View>

                        <View style={{ paddingBottom: 10, marginTop: 15, }}>

                            {/* <Text>VEHICLE: </Text> */}
                            <View style={{ flexDirection: 'row', }}>

                                <View >
                                    <Image source={require('../imgs/envelope.png')} style={{ width: 20, height: 20, marginTop: 5, marginLeft: 10 }} />
                                </View>

                                <View style={{ width: '90%', justifyContent: 'center', alignSelf: 'center', marginLeft: 10 }}>
                                    <Text style={{ fontSize: 25, }}>{item.customer} </Text>
                                    <Text style={{ color: "#34495e" }}><Text style={{ fontSize: 20 }}>ISSUE: </Text>{item.details} </Text>
                                    {item.last_note != null &&
                                        <Text style={{ color: "#34495e" }}><Text style={{ fontSize: 20 }}>LAST NOTE: </Text>{item.last_note} </Text>
                                    }
                                    <Text style={{ color: "#34495e" }}><Text style={{ fontSize: 20 }}>ASSINED TO: </Text>{item.name} </Text>

                                </View>
                            </View>

                            {/* <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>DATE: </Text>{moment(moment(item.dated, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD-MMM-YYYY ')} </Text> */}





                        </View>

                        {!hide && <View style={{ width: '100%', justifyContent: 'center', alignSelf: 'center' }}>
                            <View style={{
                                flexDirection: 'row', elevation: 1.5,
                                backgroundColor: '#fff',
                                borderWidth: 1, borderBottomLeftRadius: 15, borderBottomRightRadius: 15, borderColor: 'transparent', marginTop: 5,
                            }}>
                                {flag == 1 &&
                                    <Button
                                        onPress={() => {

                                            Alert.alert(
                                                'Are you sure?',
                                                'Want to take control of this issue',
                                                [
                                                    {
                                                        text: 'Cancel',
                                                        onPress: () => console.log('Cancel Pressed'),
                                                        style: 'cancel',
                                                    },
                                                    { text: 'OK', onPress: () => this.takeControl(this, item.id) },
                                                ],
                                                { cancelable: true },
                                            );


                                        }}

                                        style={{ width: '100%', justifyContent: 'center', }}><Text style={{ fontSize: 12, textAlign: 'center', }}>TAKE OVER  ISSUE </Text></Button>
                                }
                                {flag == 2 &&
                                    <Button
                                        onPress={() => {
                                            Linking.openURL(`tel:${item.phone}`)
                                        }}
                                        transparent style={{ width: '18%', justifyContent: 'center', borderRightWidth: 0.5 }} >
                                        <Icon ><Image source={require('../imgs/phone-call.png')} style={{ width: 20, height: 20, justifyContent: 'center', alignItems: 'center', tintColor: '#008000' }} /><Text>1</Text></Icon>



                                    </Button>}


                                {flag == 2 &&
                                    <Button

                                        onPress={() => {
                                            Linking.openURL(`tel:${item.sec_phone}`)
                                        }}
                                        // rounded style={{ width: 55,height:50,marginRight:5, justifyContent: 'center', borderWidth:0.5 }}>

                                        transparent style={{ width: '18%', justifyContent: 'center', borderRightWidth: 0.5 }} >

                                        <Icon ><Image source={require('../imgs/phone-call.png')} style={{ width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }} /><Text>2</Text></Icon>

                                    </Button>
                                }
                                {flag == 2 &&
                                    <Button

                                        onPress={() => {
                                            // alert(JSON.stringify(item))
                                            this.props.navigation.navigate('SelectedVehicle', {
                                                Vehicle_no: item.vehicle
                                            })
                                        }}
                                        //    transparent rounded style={{ width: 55,height:50, justifyContent: 'center', borderWidth:0.5,marginRight:5,alignItems:'center' }}>

                                        transparent style={{ width: '16%', justifyContent: 'center', borderRightWidth: 0.5 }} >
                                        <Icon ><Image source={require('../imgs/locat.png')} style={{ width: 20, height: 20, resizeMode: 'center', justifyContent: 'center', alignItems: 'center' }} /></Icon>


                                        {/* <Text style={{ fontSize: 12 }}>TRACK VEHICLE  </Text> */}

                                    </Button>
                                }
                                {flag == 2 &&

                                    <Button
                                        onPress={() => {
                                            this.setState({
                                                ResolveDialog: true,
                                                itemid: item.id,
                                            })
                                        }}
                                        //    transparent rounded style={{ width: 55,height:50, justifyContent: 'center', borderWidth:0.5,marginRight:5 }}>

                                        transparent style={{ width: '24%', borderRightWidth: 0.5, justifyContent: 'center' }}>
                                        <Icon ><Image source={require('../imgs/checked1.png')} style={{ width: 20, height: 20, alignItems: 'center', tintColor: '#008000' }} /></Icon>



                                        {/* <Text>RESOLVED</Text> */}

                                    </Button>
                                }
                                {flag == 2 &&
                                    <Button
                                        onPress={() => {
                                            // this.updateStatus(this, item.id, 2)
                                            this.setState({
                                                UnResolveDialog: true,
                                                itemid: item.id,

                                            })
                                        }}
                                        //    transparent rounded style={{ width: 55,height:50, justifyContent: 'center', borderWidth:0.5, }}>

                                        transparent style={{ width: '24%', justifyContent: 'center' }} >
                                        <Icon type={'Ionicons'} name="close" style={{ color: '#FF0000' }} />

                                        {/* <Text>NOT RESOLVED  </Text> */}
                                    </Button>



                                }


                            </View>

                        </View>}


                    </Card>
                </TouchableOpacity>
            </View>

        })

    }


    list_Resolved(ref, arrlist) {
        return arrlist.map((item, i) => {
            return <View >

                <Card style={{ width: '95%', alignSelf: 'center', borderRadius: 15, justifyContent: 'center', }}>
                    <View style={{ width: '90%', justifyContent: 'center', alignSelf: 'center', padding: 10 }}>
                        {/* <Text>VEHICLE: </Text> */}
                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>COSTUMER: </Text>{item.customer} </Text>
                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>ISSUE: </Text>{item.details} </Text>
                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>RESOVLE DATE: </Text>  {moment(moment(item.resolve_date, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD-MMM-YYYY ')} </Text>
                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>RESOVLE TIME: </Text> {moment(moment(item.resolve_date, 'YYYY-MM-DD HH:mm:ss').toDate()).format('hh:mm a')} </Text>
                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>NOTE: </Text> {item.note} </Text>
                        <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>RESOLVED By: </Text>{item.name} </Text>
                    </View>
                </Card>

                {/* <Item style={{ borderBottomColor: '#2ecc71', borderBottomWidth: 2 }}></Item> */}
            </View>
        })

    }

    list_UnResolved(ref, arrlist1) {
        // if (arrlist1.length > 0) {
        //     return <Spinner />
        //                     }
        return arrlist1.map((item, i) => {


            return <View>
                <Card style={{ width: '95%', alignSelf: 'center', borderRadius: 15, justifyContent: 'center', }}>
                    <View style={{ width: '100%', justifyContent: 'center', alignSelf: 'center', }}>
                        {/* <Text>VEHICLE: </Text> */}
                        <View style={{ padding: 10, width: '90%' }}>
                            {/* <Text>VEHICLE: </Text> */}
                            <Text style={{ fontSize: 25, }}>{item.customer} </Text>
                            <Text style={{ color: "#34495e" }}><Text style={{ fontSize: 20 }}>ISSUE: </Text>{item.details} </Text>

                            <Text style={{ color: "#34495e" }}><Text style={{ fontSize: 18 }}>NOTE:</Text> {item.note} </Text>
                            <Text style={{ color: "#34495e" }}><Text style={{ fontSize: 18 }}>ASSINED TO: </Text>{item.name} </Text>
                        </View>

                        <View style={{ width: '100%', justifyContent: 'center', alignSelf: 'center' }}>
                            <View style={{
                                elevation: 1.5,
                                backgroundColor: '#fff',
                                borderWidth: 1, borderBottomLeftRadius: 15, borderBottomRightRadius: 15, borderColor: 'transparent', marginTop: 5,
                            }}>
                                <Button
                                    onPress={() => {
                                        this.updateStatus(this, item.id, 0);
                                    }}

                                    transparent style={{ justifyContent: 'center' }}><Text style={{ textAlign: 'center' }} >TAKE OVER ISSUE </Text></Button>
                            </View>
                        </View>

                    </View>
                </Card>
                {/* <Item style={{ borderBottomColor: '#e74c3c', borderBottomWidth: 2 }}></Item> */}
            </View>
        })

    }
    async takeControl(ref, id) {
        this.setState({ isloading: true })
        var user_id = ref.state.user_id

        let Params = "?tab=take_control&user_id=" + user_id + "&id=" + id
        try {

            let resp = await api.get(Params)
            if (resp.status == 1) {

                // alert(JSON.stringify(resp))
                this.getPendingTickets(this)
            } else {
                alert(resp.msg)
            }

        } catch (error) {
            alert(error)
        }
    }
    async updateStatus(ref, id, status, msg) {


        let Params = "?tab=update_status&status=" + status + "&id=" + id + "&msg=" + msg

        try {
            this.setState({
                isloading: true,


            })
            let resp = await api.get(Params)


            if (resp.status == 1) {
                if (status == 0) {
                    ref.takeControl(this, id);
                }
                ref.setState({
                    Msg: ''
                })
                alert(resp.msg)
                this.getPendingTickets(this)
            } else {
                alert(resp.msg)
            }

        } catch (error) {
            alert(error)
        }
    }



    filterPendingFunction(text) {
        //passing the inserted text in textinput
        const newData = this.state.pendding_arr_copy.filter(function (item) {
            //applying filter for the inserted text in search bar
            const itemData = item.details ? item.details.toUpperCase() : ''.toUpperCase();
            const textData = text.toUpperCase();
            return itemData.indexOf(textData) > -1;
        });
        this.setState({
            pendding_arr: newData,
            search: text,
        });
        // alert(JSON.stringify(this.state.titles))
    }


    filterResolvedFunction(text) {
        //passing the inserted text in textinput
        const newData = this.state.resolved_arr_copy.filter(function (item) {
            //applying filter for the inserted text in search bar
            const itemData = item.details ? item.details.toUpperCase() : ''.toUpperCase();
            const textData = text.toUpperCase();
            return itemData.indexOf(textData) > -1;
        });
        this.setState({
            resolved_arr: newData,
            search: text,
        });
        // alert(JSON.stringify(this.state.titles))
    }

    filterUnResolvedFunction(text) {
        //passing the inserted text in textinput
        const newData = this.state.unresolved_arr_copy.filter(function (item) {
            //applying filter for the inserted text in search bar
            const itemData = item.details ? item.details.toUpperCase() : ''.toUpperCase();
            const textData = text.toUpperCase();
            return itemData.indexOf(textData) > -1;
        });
        this.setState({
            unresolved_arr: newData,
            search: text,
        });
        // alert(JSON.stringify(this.state.titles))
    }
}