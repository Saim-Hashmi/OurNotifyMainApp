
import React, { Component } from 'react';
import { TouchableOpacity, Dimensions, Text, View, Image, StatusBar, ActivityIndicator } from 'react-native';
import { Icon, Input, Item, Button, Container, Toast } from '../compat/native-base';
import { Dialog, AutoHeightImage, setJSExceptionHandler } from '../compat/legacy-shims';
import moment from 'moment'
import MapView, { Marker } from '../compat/MapView';
import Axios from 'axios';

import api from './Api'

const width = Dimensions.get('window').width

const handleError = (error, isFatal) => {
  // fetch
  // console.log(error, isFatal);
};

setJSExceptionHandler((error, isFatal) => {
  // console.log('caught global error');
  handleError(error, isFatal);
}, true);

export default class HomeScreen extends Component {
  // #1055A9
  // static navigationOptions = {
  //   header: null,

  // };


  constructor() {
    super();



    this.state = {
      latitude: 25.377858333333332,
      longitude: 68.33451833333334,
      cardata: null,
      isstoped: false,
      deviceId: "0",
      engineDialog: false,
      device: {},
      userId: '',
      pin: '',
      vehicle_no: '',
      address: null,
      isloading: false,
      showIndicator: false,

      isNormal: true,
      fontLoaded: false,
      sharing_prog: false,
      shareTimeDialog: false,
      pkgType: '',
      lang: null,

    }
  }

  componentDidMount() {
    const { navigation } = this.props
    let vehicle_no = navigation.getParam('Vehicle_no', '')

    // alert(vehicle_no)
    this.setState({
      vehicle_no: vehicle_no,
    })

    this.getVechicleData(this, vehicle_no)
  }




  getVechicleData(ref, vehicle_no) {
    ref.setState({ isloading: true })
    let myParams = "?tab=get_vehicle_location&vehicle_no=" + vehicle_no

    let url = 'http://ournotify.com/administration//call_service.php' + myParams

    Axios.get(url)
      .then(function (resp) {

        if (resp.data.code == 0) {
          try {
            // console.log(JSON.stringify(resp.data))

            if (resp.data.result != null) {
              ref.setState({
                isloading: false,
                cardata: resp.data.result,
                deviceId: resp.data.result.deviceid,
                pin: resp.data.result.pin,
                epin: resp.data.result.epin,
                latitude: parseFloat(resp.data.result.latitude),
                longitude: parseFloat(resp.data.result.longitude)
              })
              if (resp.data.result != null) {
                if (resp.data.result.sub_type == 1) {
                  ref.setState({
                    pkgType: 'Owner ship'
                  })

                } else {
                  ref.setState({
                    pkgType: 'Rental'
                  })

                }
              }

              ref.getAddress(ref, resp.data.result.latitude, resp.data.result.longitude)
            } else {
              alert('No Data Found!')
              ref.props.navigation.goBack()
            }

          } catch (e) {
            handleError(e, false)
          }
        } else {
          alert('No Data Found!')
          ref.props.navigation.goBack()
        }
      })
      .catch(function (error) {
        handleError(error, false)
      });

  }

  getStatus(data) {
    let val = 'unknown'

    const isMoving = data.ignition && data.motion

    const isIdle = data.ignition && !data.motion
    const isParked = !data.ignition && !data.motion

    if (isMoving) {
      val = "Moving"
    }

    if (isIdle) {
      val = "Idle"
    }

    if (isParked) {
      val = "Parked"
    }


    return val
  }
  getAddress(ref, lat, lng) {

    const url = "http://185.247.117.68/nominatim/reverse.php?lat=" + lat + "&lon=" + lng + "&zoom=18&format=json"

    Axios.get(url)
      .then(function (response) {

        if (response.data.display_name != null) {

          const address = response.data.display_name
          ref.setState({ address })

          ref.fit(ref)
        } else {

          ref.setState({ address: 'No Address Found' })
        }
      })
      .catch(function (error) {
        handleError(error, false)
      });
  }


  async deviceOnOff(ref, deviceId, action) {
    let comand = ""
    if (action == "1") {
      comand = "engineResume"
    } else {
      comand = "engineStop"
    }

    var myParams = '?tab=engine&deviceId=' + deviceId + '&action=' + comand;
  
    try {

      let resp = await api.get(myParams)
      
    

      if (resp.code == 0) {

      }
      else {
        alert(resp.msg)
      }

    } catch (error) {
       alert(error)
      handleError(error, false)
    }
  }

  fit(ref) {
    setTimeout(function () {

      if (ref.refs.map != null) {
        ref.refs.map.fitToElements(true);
      }
    }, 200);
  }

  render() {
    let pkgType = ''
    // if(this.state.cardata!=null){
    //   if(this.state.cardata.sub_type==1){
    //     pkgType = 'Owner ship'
    //   }else{
    //     pkgType = 'Rental'
    //   }
    // }
    if (this.state.isloading) {
      return <View style={{ flex: 1 }}>
        <Button
          transparent
          style={{ position: 'absolute', left: 0, top: 30 }}
          onPress={() => {
            this.props.navigation.goBack()
          }}><Icon name='arrow-back' style={{ color: 'blue' }}></Icon></Button>

        <View style={{ bottom: 0, top: 0, right: 0, left: 0, position: 'absolute', justifyContent: 'center', flex: 1 }}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>

      </View>
    }

    return (

      <Container >



        <StatusBar

          backgroundColor="#0000ff"
          barStyle="dark-content"

        />
        <Dialog
          visible={this.state.engineDialog}
          onTouchOutside={() => this.setState({ engineDialog: false })} >
          <View>
            <Text style={{ fontFamily: 'f_regular', fontSize: 20, color: '#c0392b' }}>Do it on your Responsibility</Text>
            <Text style={{ fontFamily: 'f_light', fontSize: 14, textAlign: 'justify' }}>Be Responsible
           </Text>


            <View flexDirection='row' style={{ alignSelf: 'flex-end', padding: 3 }}>
              <Button info
                style={{ width: 80, alignItems: 'center' }}
                onPress={() => {
                  this.setState({ engineDialog: false })
                }}>
                <Text style={{ textAlign: 'center', paddingLeft: 10 }}>CENCLE</Text>
              </Button>
              <Button danger style={{ marginLeft: 4, }} onPress={() => {

                this.deviceOnOff(this, this.state.deviceId, "0")
                this.setState({ engineDialog: false })

              }}>
                <Text style={{ textAlign: 'center', padding: 20 }}>OFF </Text>
              </Button>
              <Button success style={{ marginLeft: 4, }} onPress={() => {

                this.deviceOnOff(this, this.state.deviceId, "1")
                this.setState({ engineDialog: false })

              }}>
                <Text style={{ textAlign: 'center', padding: 20 }}>ON </Text>
              </Button>
            </View>
          </View>
        </Dialog>




        <View style={{ marginTop: 20 }}>
          <Button transparent
            onPress={() => {
              this.props.navigation.goBack()
            }}
          >
            <Icon name='arrow-back' />
          </Button>
          <View style={{ justifyContent: 'center', alignSelf: 'center', alignItems: 'center' }}>
            <Text style={{ color: '#333', fontSize: 25, marginTop: -20, fontFamily: 'f_nxbold', textAlign: 'center' }}>{this.state.vehicle_no}</Text>

            <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>CUSTOMER NAME: </Text>{this.state.cardata != null ? this.state.cardata.customer_name : ''}</Text>
            <Text style={{ color: '#777777', fontSize: 17, marginTop: -2, fontFamily: 'f_regular', textAlign: 'center' }}><Text style={{ color: '#333', fontSize: 17, marginTop: -2, fontFamily: 'f_nxbold', textAlign: 'center' }}>Pin:</Text> {this.state.pin != null ? this.state.pin : ''}</Text>
            <Text style={{ color: '#777777', fontSize: 17, marginTop: -2, fontFamily: 'f_regular', textAlign: 'center' }}><Text style={{ color: '#333', fontSize: 17, marginTop: -2, fontFamily: 'f_nxbold', textAlign: 'center' }}>Emergency Pin:</Text> {this.state.epin != null ? this.state.epin : ''}</Text>
            <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>EXPIRY DATE: </Text>{this.state.cardata != null ? moment(moment(this.state.cardata.sub_ends, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD-MMM-YYYY ') : '00:00'} </Text>
            <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>EXPIRY TIME: </Text>{this.state.cardata != null ? moment(moment(this.state.cardata.sub_ends, 'YYYY-MM-DD HH:mm:ss').toDate()).format('hh:mm a') : '00:00'} </Text>
            <Text style={{ color: "#34495e" }}><Text style={{ fontWeight: 'bold' }}>PAKEGE TYPE: </Text>{this.state.pkgType != null ? this.state.pkgType : ''}</Text>

          </View>

          <View style={{ width: '80%', marginTop: 20, marginLeft: 20, marginBottom: 10, }}>

            <View flexDirection='row' style={{ alignItems: 'center', }}>
              <Image style={{ width: 25, height: 25, resizeMode: 'contain' }} source={require('../imgs/ico_cal.png')}></Image>

              <Text style={{ marginLeft: 10, fontFamily: 'f_nxbold', fontSize: 12 }}>{this.state.cardata != null ? moment(moment(this.state.cardata.time, 'YYYY-MM-DD HH:mm:ss').toDate()).format('DD-MMM-YYYY ') : '00:00'} </Text>
            </View>


            <View flexDirection='row' style={{ alignItems: 'center', position: 'absolute', right: 20, }}>

              <Image style={{ width: 25, height: 25, resizeMode: 'contain' }} source={require('../imgs/ico_time.png')}></Image>

              <Text style={{ marginLeft: 10, fontFamily: 'f_nxbold', fontSize: 12 }}> {this.state.cardata != null ? moment(moment(this.state.cardata.time, 'YYYY-MM-DD HH:mm:ss').toDate()).format('hh:mm a') : '00:00'}</Text>
            </View>
          </View>
          <AutoHeightImage
            width={width - 50}
            source={require('../imgs/30.png')}
          />
          <View flexDirection='row' >
            <View flexDirection='row' style={{ flex: 0.33, padding: 10, alignItems: 'center', }}>
              <Image style={{ width: 20, height: 20, resizeMode: 'contain' }} source={require('../imgs/ico_wave.png')}></Image>
              <View style={{ paddingLeft: 10 }}>

                <Text style={{ color: '#777777', fontFamily: 'f_nxbold', fontSize: 10, }}>STATUS</Text>

                <Text style={{ color: '#000', fontSize: 18, marginTop: -2, fontFamily: 'f_nxbold' }}>{this.state.cardata != null ? this.getStatus(this.state.cardata.attributes) : ''}</Text>




              </View>



            </View>
            <AutoHeightImage
              width={5}
              style={{ resizeMode: 'contain' }}
              source={require('../imgs/31.png')}
            />
            <View flexDirection='row' style={{ flex: 0.33, padding: 10, alignItems: 'center' }}>
              <Image style={{ width: 20, height: 20, resizeMode: 'contain' }} source={require('../imgs/ico_key.png')}></Image>
              <View style={{ paddingLeft: 10 }}>

                <Text style={{ color: '#777777', fontFamily: 'f_nxbold', fontSize: 10, }}>Ignition </Text>

                <Text style={{ color: '#000', fontSize: 18, marginTop: -4, fontFamily: 'f_nxbold' }}>{this.state.cardata != null ? this.state.cardata.attributes.ignition ? "ON" : 'OFF' : ''}</Text>




              </View>



            </View>
            <AutoHeightImage
              width={5}
              style={{ resizeMode: 'contain' }}
              source={require('../imgs/31.png')}
            />
            <View flexDirection='row' style={{ flex: 0.33, padding: 10, alignItems: 'center' }}>
              <Image style={{ width: 20, height: 20, resizeMode: 'contain' }} source={require('../imgs/ico_speed.png')}></Image>
              <View style={{ paddingLeft: 10 }}>

                <Text style={{ color: '#777777', fontFamily: 'f_nxbold', fontSize: 10, }}>Speed</Text>
                <Item style={{ borderBottomColor: 'transparent' }}>
                  <Text style={{ color: '#000', fontSize: 18, marginTop: -4, fontFamily: 'f_nxbold' }}>{this.state.cardata != null ? parseFloat(this.state.cardata.speed).toFixed(2) : '0'}</Text>

                  <Text style={{ color: '#000', fontSize: 8, fontFamily: 'f_nxbold' }}>KM/H </Text>

                </Item>




              </View>



            </View>
          </View>
          <View>
            <AutoHeightImage
              width={width - 50}
              source={require('../imgs/30.png')}
            />
            <View flexDirection='row' style={{ marginTop: 5, paddingLeft: 10, alignItems: 'center' }}>
              <Image style={{ width: 20, height: 20, resizeMode: 'contain' }} source={require('../imgs/29.png')}></Image>


              <View style={{ width: '95%' }}>

                <View flexDirection='row' style={{ alignItems: 'center' }}>
                  <Text style={{ color: '#777777', fontFamily: 'f_nxbold', fontSize: 17 }}> Address </Text>


                  <TouchableOpacity onPress={() => {

                    this.reportLocation(this.state.latitude, this.state.longitude, this.state.address)
                  }}>
                    <Text style={{ color: '#e74c3c', fontFamily: 'f_nxbold', fontSize: 12 }}> (Report Location) </Text>

                  </TouchableOpacity>
                  {this.state.showIndicator && <ActivityIndicator />}
                </View>
                <Text style={{ color: '#000', fontSize: 14, marginTop: 0, fontFamily: 'f_nxbold', lineHeight: 20, marginRight: 10, marginBottom: 10 }}>{this.state.address == null ? 'LOADING' : this.state.address}.</Text>


              </View>
            </View>
          </View>
        </View>


        {this.state.cardata != null &&
          <MapView
            ref='map'
            scrollEnabled={true}
            style={{ flex: 1 }}
            maxZoomLevel={this.state.isNormal ? 16 : 20}
            mapType={this.state.isNormal ? 'standard' : 'hybrid'}
            initiaRregion={{
              latitude: 25.375172,
              longitude: 68.348776,
              latitudeDelta: 0.0662,
              longitudeDelta: 0.0550,
            }}
          >
            <Marker coordinate={{
              latitude: this.state.latitude,
              longitude: this.state.longitude
            }} >
            </Marker>
          </MapView>

        }
        <Button style={{position:'absolute',bottom:40, alignSelf: 'flex-end', width: 60, height: 60, borderRadius: 50, marginBottom: 10, marginRight: 10 }} transparent
          onPress={() => {
            this.setState({
              isNormal: !this.state.isNormal
            })
          }}
        >

          <Image style={{
            width: 60, height: 60, resizeMode: 'contain',
          }} source={require('../imgs/ico_satliteView.png')} />


        </Button>
        <Button
          onPress={() => {
            this.setState({ engineDialog: true })
          }}
          block style={{
            position: 'absolute', bottom: 20, alignSelf: 'center',
            backgroundColor: '#ffc239', width: '80%', height: 35, borderRadius: 5, borderColor: '#000',
            borderWidth: 1,
          }}

        >
          <Text style={{ color: '#000', alignSelf: 'center' }}>Engine:ON/OFF</Text>

        </Button>

      </Container>


    );
  }

  async reportLocation(lat, lng, address) {
    this.setState({ showIndicator: true })
    let Params = "?tab=location&lat=" + lat + "&lng=" + lng + "&address=" + address
    try {

      let resp = await api.get(Params)
      this.setState({ showIndicator: false })
      if (resp.status == 1) {


        // alert(JSON.stringify(resp))   
      } else {
        alert(resp.msg)
      }

    } catch (error) {
      alert(error)
    }
  }
}

