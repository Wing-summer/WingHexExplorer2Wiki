cmake_minimum_required(VERSION 3.19)
project(HelloWingPlugin LANGUAGES CXX)

set(WINGHEX_SOURCE "" CACHE PATH "WingHexExplorer2 source checkout")
if(NOT EXISTS "${WINGHEX_SOURCE}/WingPlugin/CMakeLists.txt")
    message(FATAL_ERROR "Set WINGHEX_SOURCE to a checkout with SDK submodules initialized")
endif()

add_subdirectory("${WINGHEX_SOURCE}/WingPlugin" "${CMAKE_CURRENT_BINARY_DIR}/WingPlugin")
include("${WINGHEX_SOURCE}/src/WingPlugin.cmake")

add_wing_plugin(
    NAME HelloWingPlugin
    TYPE PLUGIN
    SOURCES HelloWingPlugin.cpp
)
