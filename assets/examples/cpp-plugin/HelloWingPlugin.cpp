// SPDX-License-Identifier: CC-BY-NC-SA-4.0
#include <WingPlugin/iwingplugin.h>

class HelloWingPlugin final : public WingHex::IWingPlugin {
    Q_OBJECT
    Q_PLUGIN_METADATA(IID "com.wingsummer.iwingplugin" FILE "HelloWingPlugin.json")
    Q_INTERFACES(WingHex::IWingPlugin)

public:
    virtual bool init(const std::unique_ptr<QSettings> &) override { return true; }
    virtual void unload(std::unique_ptr<QSettings> &) override {}

    virtual const QString pluginName() const override {
        return QStringLiteral("Hello Wing Plugin");
    }

    virtual const QString pluginComment() const override {
        return QStringLiteral("Minimal plugin from the WingHexExplorer2 documentation");
    }
};

#include "HelloWingPlugin.moc"
