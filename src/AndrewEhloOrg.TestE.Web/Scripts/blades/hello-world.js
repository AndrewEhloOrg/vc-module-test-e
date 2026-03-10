angular.module('AndrewEhloOrg.TestE')
    .controller('AndrewEhloOrg.TestE.helloWorldController', ['$scope', 'AndrewEhloOrg.TestE.webApi', function ($scope, api) {
        var blade = $scope.blade;
        blade.title = 'TestE';

        blade.refresh = function () {
            api.get(function (data) {
                blade.title = 'TestE.blades.hello-world.title';
                blade.data = data.result;
                blade.isLoading = false;
            });
        };

        blade.refresh();
    }]);
