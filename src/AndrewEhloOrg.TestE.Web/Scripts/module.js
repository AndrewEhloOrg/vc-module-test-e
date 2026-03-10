// Call this to register your module to main application
var moduleName = 'AndrewEhloOrg.TestE';

if (AppDependencies !== undefined) {
    AppDependencies.push(moduleName);
}

angular.module(moduleName, [])
    .config(['$stateProvider',
        function ($stateProvider) {
            $stateProvider
                .state('workspace.TestEState', {
                    url: '/test-e',
                    templateUrl: '$(Platform)/Scripts/common/templates/home.tpl.html',
                    controller: [
                        'platformWebApp.bladeNavigationService',
                        function (bladeNavigationService) {
                            var newBlade = {
                                id: 'blade1',
                                controller: 'AndrewEhloOrg.TestE.helloWorldController',
                                template: 'Modules/$(AndrewEhloOrg.TestE)/Scripts/blades/hello-world.html',
                                isClosingDisabled: true,
                            };
                            bladeNavigationService.showBlade(newBlade);
                        }
                    ]
                });
        }
    ])
    .run(['platformWebApp.mainMenuService', '$state',
        function (mainMenuService, $state) {
            //Register module in main menu
            var menuItem = {
                path: 'browse/test-e',
                icon: 'fa fa-cube',
                title: 'TestE',
                priority: 100,
                action: function () { $state.go('workspace.TestEState'); },
                permission: 'test-e:access',
            };
            mainMenuService.addMenuItem(menuItem);
        }
    ]);
